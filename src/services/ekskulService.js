import { supabase } from '../lib/supabaseClient';

export async function getAllExtracurriculars() {
  const { data, error } = await supabase
    .from('extracurriculars')
    .select('*')
    .order('name', { ascending: true });

  if (error) throw error;
  return data || [];
}

export async function createExtracurricular(ekskulData) {
  const { data, error } = await supabase
    .from('extracurriculars')
    .insert([ekskulData])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateExtracurricular(id, ekskulData) {
  const { data, error } = await supabase
    .from('extracurriculars')
    .update(ekskulData)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteExtracurricular(id) {
  const { error } = await supabase
    .from('extracurriculars')
    .delete()
    .eq('id', id);

  if (error) throw error;
}