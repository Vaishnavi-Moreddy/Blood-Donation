import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      users_profile: {
        Row: {
          id: string;
          full_name: string;
          role: 'donor' | 'hospital' | 'admin';
          blood_group: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-' | null;
          phone: string | null;
          location: string | null;
          latitude: number | null;
          longitude: number | null;
          availability: boolean;
          hospital_name: string | null;
          is_approved: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name: string;
          role: 'donor' | 'hospital' | 'admin';
          blood_group?: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-' | null;
          phone?: string | null;
          location?: string | null;
          latitude?: number | null;
          longitude?: number | null;
          availability?: boolean;
          hospital_name?: string | null;
          is_approved?: boolean;
        };
        Update: {
          full_name?: string;
          blood_group?: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-' | null;
          phone?: string | null;
          location?: string | null;
          latitude?: number | null;
          longitude?: number | null;
          availability?: boolean;
          hospital_name?: string | null;
          is_approved?: boolean;
        };
      };
      blood_requests: {
        Row: {
          id: string;
          created_by: string | null;
          patient_name: string;
          blood_group: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
          hospital_name: string;
          location: string;
          latitude: number | null;
          longitude: number | null;
          contact_number: string;
          urgency: 'low' | 'medium' | 'high' | 'critical';
          units_needed: number;
          status: 'pending' | 'accepted' | 'completed' | 'cancelled';
          accepted_by: string | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          created_by?: string | null;
          patient_name: string;
          blood_group: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
          hospital_name: string;
          location: string;
          latitude?: number | null;
          longitude?: number | null;
          contact_number: string;
          urgency?: 'low' | 'medium' | 'high' | 'critical';
          units_needed?: number;
          status?: 'pending' | 'accepted' | 'completed' | 'cancelled';
          accepted_by?: string | null;
          notes?: string | null;
        };
        Update: {
          patient_name?: string;
          blood_group?: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
          hospital_name?: string;
          location?: string;
          contact_number?: string;
          urgency?: 'low' | 'medium' | 'high' | 'critical';
          units_needed?: number;
          status?: 'pending' | 'accepted' | 'completed' | 'cancelled';
          accepted_by?: string | null;
          notes?: string | null;
        };
      };
      blood_inventory: {
        Row: {
          id: string;
          hospital_id: string;
          blood_group: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
          units_available: number;
          last_updated_by: string | null;
          updated_at: string;
        };
        Insert: {
          hospital_id: string;
          blood_group: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
          units_available?: number;
          last_updated_by?: string | null;
        };
        Update: {
          units_available?: number;
          last_updated_by?: string | null;
        };
      };
      donation_history: {
        Row: {
          id: string;
          donor_id: string | null;
          request_id: string | null;
          hospital_name: string;
          blood_group: string;
          units_donated: number;
          donation_date: string;
        };
      };
      notifications: {
        Row: {
          id: string;
          user_id: string;
          type: 'email' | 'sms' | 'in-app';
          title: string;
          message: string;
          request_id: string | null;
          status: 'pending' | 'sent' | 'failed';
          sent_at: string | null;
          created_at: string;
        };
      };
    };
  };
};
