import { supabase } from '../lib/supabaseClient';

// Kirim pesan dari form kontak (public)
export async function sendContactMessage(messageData) {
  const { data, error } = await supabase
    .from('contact_messages')
    .insert([{
      ...messageData,
      is_read: false
    }])
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Ambil semua pesan (admin)
export async function getAllMessages() {
  const { data, error } = await supabase
    .from('contact_messages')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

// Ambil jumlah pesan belum dibaca (admin)
export async function getUnreadCount() {
  const { count, error } = await supabase
    .from('contact_messages')
    .select('*', { count: 'exact', head: true })
    .eq('is_read', false);

  if (error) throw error;
  return count;
}

// Tandai pesan sebagai sudah dibaca (admin)
export async function markAsRead(id) {
  const { data, error } = await supabase
    .from('contact_messages')
    .update({ is_read: true })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Hapus pesan (admin)
export async function deleteMessage(id) {
  const { error } = await supabase
    .from('contact_messages')
    .delete()
    .eq('id', id);

  if (error) throw error;
}
