import { supabase } from '../lib/supabaseClient';

// Ambil semua agenda (untuk admin)
export async function getAllAgendas() {
  const { data, error } = await supabase
    .from('agendas')
    .select('*')
    .order('event_date', { ascending: true });

  if (error) throw error;
  return data || [];
}

// ✅ Agenda mendatang (public)
// Tampilkan yang statusnya BUKAN COMPLETED & tanggal >= hari ini
export async function getUpcomingAgendas() {
  const today = new Date().toISOString().split('T')[0];

  const { data, error } = await supabase
    .from('agendas')
    .select('*')
    .neq('status', 'COMPLETED')
    .gte('event_date', today)
    .order('event_date', { ascending: true });

  if (error) throw error;
  return data || [];
}

// ✅ Agenda selesai/lewat (public)
// Tampilkan yang statusnya COMPLETED ATAU tanggal < hari ini
export async function getPastAgendas() {
  const today = new Date().toISOString().split('T')[0];

  const { data, error } = await supabase
    .from('agendas')
    .select('*')
    .or(`status.eq.COMPLETED,event_date.lt.${today}`)
    .order('event_date', { ascending: false });

  if (error) throw error;
  return data || [];
}

// Create agenda
export async function createAgenda(agendaData) {
  const { data, error } = await supabase
    .from('agendas')
    .insert([{
      ...agendaData,
      status: agendaData.status || 'UPCOMING'
    }])
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Update agenda
export async function updateAgenda(id, agendaData) {
  const { data, error } = await supabase
    .from('agendas')
    .update(agendaData)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Delete agenda
export async function deleteAgenda(id) {
  const { error } = await supabase
    .from('agendas')
    .delete()
    .eq('id', id);

  if (error) throw error;
}