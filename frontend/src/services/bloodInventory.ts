import { supabase } from '../lib/supabase';

export interface BloodInventory {
  id: string;
  hospital_id: string;
  blood_group: string;
  units_available: number;
  last_updated_by: string | null;
  updated_at: string;
}

export const getHospitalInventory = async (hospitalId: string) => {
  const { data, error } = await supabase
    .from('blood_inventory')
    .select('*')
    .eq('hospital_id', hospitalId)
    .order('blood_group');

  return { data, error };
};

export const getAllInventory = async () => {
  const { data, error } = await supabase
    .from('blood_inventory')
    .select(`
      *,
      users_profile!blood_inventory_hospital_id_fkey(hospital_name, location)
    `);

  return { data, error };
};

export const updateInventory = async (
  hospitalId: string,
  bloodGroup: string,
  unitsAvailable: number
) => {
  const { data: { user } } = await supabase.auth.getUser();

  const { data: existing } = await supabase
    .from('blood_inventory')
    .select('id')
    .eq('hospital_id', hospitalId)
    .eq('blood_group', bloodGroup)
    .maybeSingle();

  if (existing) {
    const { data, error } = await supabase
      .from('blood_inventory')
      .update({
        units_available: unitsAvailable,
        last_updated_by: user?.id,
      })
      .eq('id', existing.id)
      .select()
      .single();

    return { data, error };
  } else {
    const { data, error } = await supabase
      .from('blood_inventory')
      .insert({
        hospital_id: hospitalId,
        blood_group: bloodGroup,
        units_available: unitsAvailable,
        last_updated_by: user?.id,
      })
      .select()
      .single();

    return { data, error };
  }
};

export const initializeInventory = async (hospitalId: string) => {
  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const { data: { user } } = await supabase.auth.getUser();

  const inventoryData = bloodGroups.map(group => ({
    hospital_id: hospitalId,
    blood_group: group,
    units_available: 0,
    last_updated_by: user?.id,
  }));

  const { data, error } = await supabase
    .from('blood_inventory')
    .upsert(inventoryData, {
      onConflict: 'hospital_id,blood_group',
      ignoreDuplicates: false,
    })
    .select();

  return { data, error };
};

export const getInventoryByBloodGroup = async (bloodGroup: string) => {
  const { data, error } = await supabase
    .from('blood_inventory')
    .select(`
      *,
      users_profile!blood_inventory_hospital_id_fkey(hospital_name, location, phone)
    `)
    .eq('blood_group', bloodGroup)
    .gt('units_available', 0);

  return { data, error };
};
