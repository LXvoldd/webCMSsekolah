import { supabase } from '../lib/supabaseClient';

export async function getAllGalleries() {
  const { data, error } = await supabase
    .from('galleries')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

// Filter galeri berdasarkan kategori
export async function getGalleriesByCategory(category) {
  const { data, error } = await supabase
    .from('galleries')
    .select('*')
    .eq('category', category)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

export async function createGallery(galleryData) {
  const { data, error } = await supabase
    .from('galleries')
    .insert([galleryData])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteGallery(id) {
  const { error } = await supabase
    .from('galleries')
    .delete()
    .eq('id', id);

  if (error) throw error;
}

// Upload foto ke Supabase Storage bucket 'public-assets'
export async function uploadGalleryImage(file) {
  const filePath = `galleries/${Date.now()}_${file.name}`;

  const { error: uploadError } = await supabase.storage
    .from('public-assets')
    .upload(filePath, file);

  if (uploadError) throw uploadError;

  const { data: { publicUrl } } = supabase.storage
    .from('public-assets')
    .getPublicUrl(filePath);

  return publicUrl;
}

// Upload multiple foto sekaligus
export async function uploadMultipleImages(files) {
  const urls = [];
  for (const file of files) {
    const url = await uploadGalleryImage(file);
    urls.push(url);
  }
  return urls;
}
