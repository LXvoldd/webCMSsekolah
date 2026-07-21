import { supabase } from '../lib/supabaseClient';

export async function getAllFacilities() {
  const { data, error } = await supabase
    .from('facilities')
    .select('*')
    .order('name', { ascending: true });

  if (error) throw error;
  return data;
}

export async function createFacility(facilityData) {
  const { data, error } = await supabase
    .from('facilities')
    .insert([facilityData])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateFacility(id, facilityData) {
  const { data, error } = await supabase
    .from('facilities')
    .update(facilityData)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteFacility(id) {
  const { error } = await supabase
    .from('facilities')
    .delete()
    .eq('id', id);

  if (error) throw error;
}

// Upload gambar fasilitas ke Supabase Storage
export async function uploadFacilityImage(file) {
  const filePath = `facilities/${Date.now()}_${file.name}`;

  const { error: uploadError } = await supabase.storage
    .from('public-assets')
    .upload(filePath, file);

  if (uploadError) throw uploadError;

  const { data: { publicUrl } } = supabase.storage
    .from('public-assets')
    .getPublicUrl(filePath);

  return publicUrl;
}
