import { supabase } from '../lib/supabase';

export interface Donor {
  id: string;
  full_name: string;
  blood_group: string;
  location: string;
  phone: string | null;
  availability: boolean;
}

export const searchDonors = async (filters: {
  bloodGroup?: string;
  location?: string;
  availableOnly?: boolean;
}) => {
  let query = supabase
    .from('users_profile')
    .select('id, full_name, blood_group, location, phone, availability')
    .eq('role', 'donor');

  if (filters.bloodGroup) {
    query = query.eq('blood_group', filters.bloodGroup);
  }

  if (filters.location) {
    query = query.ilike('location', `%${filters.location}%`);
  }

  if (filters.availableOnly) {
    query = query.eq('availability', true);
  }

  const { data, error } = await query.order('full_name');

  return { data, error };
};

export const getAvailableDonorsByBloodGroup = async (bloodGroup: string) => {
  const { data, error } = await supabase
    .from('users_profile')
    .select('id, full_name, blood_group, location, phone, availability')
    .eq('role', 'donor')
    .eq('blood_group', bloodGroup)
    .eq('availability', true);

  return { data, error };
};

export const getDonorStats = async (donorId: string) => {
  const { data, error } = await supabase
    .from('donation_history')
    .select('*')
    .eq('donor_id', donorId);

  const totalDonations = data?.length || 0;
  const totalUnits = data?.reduce((sum, donation) => sum + donation.units_donated, 0) || 0;

  return { totalDonations, totalUnits, error };
};

export const getTopDonors = async (limit: number = 10) => {
  const { data, error } = await supabase
    .from('donation_history')
    .select(`
      donor_id,
      units_donated,
      users_profile!donation_history_donor_id_fkey(full_name, blood_group, location)
    `)
    .order('donation_date', { ascending: false });

  if (error) return { data: null, error };

  const donorMap = new Map();
  data?.forEach(donation => {
    const donorId = donation.donor_id;
    if (!donorMap.has(donorId)) {
      donorMap.set(donorId, {
        donor_id: donorId,
        profile: donation.users_profile,
        total_units: 0,
        donation_count: 0,
      });
    }
    const donor = donorMap.get(donorId);
    donor.total_units += donation.units_donated;
    donor.donation_count += 1;
  });

  const topDonors = Array.from(donorMap.values())
    .sort((a, b) => b.total_units - a.total_units)
    .slice(0, limit);

  return { data: topDonors, error: null };
};

export const recordDonation = async (data: {
  donor_id: string;
  request_id: string;
  hospital_name: string;
  blood_group: string;
  units_donated: number;
}) => {
  const { data: donation, error } = await supabase
    .from('donation_history')
    .insert(data)
    .select()
    .single();

  return { data: donation, error };
};
