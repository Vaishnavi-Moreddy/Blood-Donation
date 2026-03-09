import { supabase } from '../lib/supabase';

export const getAllUsers = async () => {
  const { data, error } = await supabase
    .from('users_profile')
    .select('*')
    .order('created_at', { ascending: false });

  return { data, error };
};

export const getUsersByRole = async (role: string) => {
  const { data, error } = await supabase
    .from('users_profile')
    .select('*')
    .eq('role', role)
    .order('created_at', { ascending: false });

  return { data, error };
};

export const approveHospital = async (hospitalId: string) => {
  const { data, error } = await supabase
    .from('users_profile')
    .update({ is_approved: true })
    .eq('id', hospitalId)
    .select()
    .single();

  return { data, error };
};

export const getPendingHospitals = async () => {
  const { data, error } = await supabase
    .from('users_profile')
    .select('*')
    .eq('role', 'hospital')
    .eq('is_approved', false);

  return { data, error };
};

export const getSystemStats = async () => {
  const [donorsResult, hospitalsResult, requestsResult, inventoryResult, donationsResult] = await Promise.all([
    supabase.from('users_profile').select('id', { count: 'exact' }).eq('role', 'donor'),
    supabase.from('users_profile').select('id', { count: 'exact' }).eq('role', 'hospital').eq('is_approved', true),
    supabase.from('blood_requests').select('id, status', { count: 'exact' }),
    supabase.from('blood_inventory').select('units_available'),
    supabase.from('donation_history').select('units_donated'),
  ]);

  const totalDonors = donorsResult.count || 0;
  const totalHospitals = hospitalsResult.count || 0;
  const totalRequests = requestsResult.count || 0;
  const activeRequests = requestsResult.data?.filter(r => r.status === 'pending').length || 0;
  const completedRequests = requestsResult.data?.filter(r => r.status === 'completed').length || 0;
  const totalBloodUnits = inventoryResult.data?.reduce((sum, inv) => sum + inv.units_available, 0) || 0;
  const totalDonations = donationsResult.data?.reduce((sum, d) => sum + d.units_donated, 0) || 0;

  return {
    totalDonors,
    totalHospitals,
    totalRequests,
    activeRequests,
    completedRequests,
    totalBloodUnits,
    totalDonations,
  };
};

export const deleteUser = async (userId: string) => {
  const { error } = await supabase
    .from('users_profile')
    .delete()
    .eq('id', userId);

  return { error };
};

export const updateUserRole = async (userId: string, role: string) => {
  const { data, error } = await supabase
    .from('users_profile')
    .update({ role })
    .eq('id', userId)
    .select()
    .single();

  return { data, error };
};
