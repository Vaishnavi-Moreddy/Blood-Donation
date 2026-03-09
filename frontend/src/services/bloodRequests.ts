import { supabase } from '../lib/supabase';

export interface BloodRequest {
  id: string;
  created_by: string | null;
  patient_name: string;
  blood_group: string;
  hospital_name: string;
  location: string;
  contact_number: string;
  urgency: string;
  units_needed: number;
  status: string;
  accepted_by: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export const getAllBloodRequests = async () => {
  const { data, error } = await supabase
    .from('blood_requests')
    .select('*')
    .order('created_at', { ascending: false });

  return { data, error };
};

export const getBloodRequestById = async (id: string) => {
  const { data, error } = await supabase
    .from('blood_requests')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  return { data, error };
};

export const createBloodRequest = async (requestData: {
  patient_name: string;
  blood_group: string;
  hospital_name: string;
  location: string;
  contact_number: string;
  urgency: string;
  units_needed: number;
  notes?: string;
  latitude?: number;
  longitude?: number;
}) => {
  const { data: { user } } = await supabase.auth.getUser();

  const { data, error } = await supabase
    .from('blood_requests')
    .insert({
      ...requestData,
      created_by: user?.id,
    })
    .select()
    .single();

  return { data, error };
};

export const updateBloodRequestStatus = async (
  id: string,
  status: string,
  acceptedBy?: string
) => {
  const updateData: any = { status };
  if (acceptedBy) {
    updateData.accepted_by = acceptedBy;
  }

  const { data, error } = await supabase
    .from('blood_requests')
    .update(updateData)
    .eq('id', id)
    .select()
    .single();

  return { data, error };
};

export const getMyRequests = async (userId: string) => {
  const { data, error } = await supabase
    .from('blood_requests')
    .select('*')
    .eq('created_by', userId)
    .order('created_at', { ascending: false });

  return { data, error };
};

export const getAcceptedRequests = async (userId: string) => {
  const { data, error } = await supabase
    .from('blood_requests')
    .select('*')
    .eq('accepted_by', userId)
    .order('created_at', { ascending: false });

  return { data, error };
};

export const getPendingRequests = async () => {
  const { data, error } = await supabase
    .from('blood_requests')
    .select('*')
    .eq('status', 'pending')
    .order('created_at', { ascending: false });

  return { data, error };
};

export const getRequestsByBloodGroup = async (bloodGroup: string) => {
  const { data, error } = await supabase
    .from('blood_requests')
    .select('*')
    .eq('blood_group', bloodGroup)
    .eq('status', 'pending')
    .order('created_at', { ascending: false });

  return { data, error };
};
