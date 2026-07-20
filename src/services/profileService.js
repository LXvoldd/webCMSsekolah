import { supabase } from '../lib/supabaseClient';

export async function getSchoolProfile() {
  const { data, error } = await supabase
    .from('school_profiles')
    .select('*')
    .limit(1);

  if (error) {
    console.error('Error fetching profile:', error);
    return null; // Jangan throw error, return null saja
  }

  // Kembalikan data pertama, atau null jika kosong
  return data && data.length > 0 ? data[0] : null;
}