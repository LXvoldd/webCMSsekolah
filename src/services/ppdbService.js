import { supabase } from '../lib/supabaseClient';

// ==========================================
// FETCH DATA
// ==========================================

// Ambil semua pendaftar (untuk admin)
export async function getApplicants() {
  const { data, error } = await supabase
    .from('ppdb_applicants')
    .select('*, ppdb_documents(*)')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

// Cari pendaftar berdasarkan nomor pendaftaran
export async function getApplicantByRegistrationNumber(registrationNumber) {
  const { data, error } = await supabase
    .from('ppdb_applicants')
    .select('*, ppdb_documents(*)')
    .eq('registration_number', registrationNumber)
    .maybeSingle(); // ✅ Gunakan maybeSingle agar tidak error jika tidak ditemukan

  if (error) throw error;
  return data; // Bisa null jika tidak ditemukan
}

// ✅ Cari pendaftar berdasarkan NISN (untuk antisipasi lupa nomor)
export async function getApplicantByNISN(nisn) {
  const { data, error } = await supabase
    .from('ppdb_applicants')
    .select('*, ppdb_documents(*)')
    .eq('nisn', nisn)
    .maybeSingle(); // ✅ Gunakan maybeSingle

  if (error) throw error;
  return data; // Bisa null jika tidak ditemukan
}

// ✅ Cari pendaftar berdasarkan email (alternatif lain)
export async function getApplicantByEmail(email) {
  const { data, error } = await supabase
    .from('ppdb_applicants')
    .select('*, ppdb_documents(*)')
    .eq('email', email)
    .maybeSingle();

  if (error) throw error;
  return data;
}

// ==========================================
// PENDAFTARAN
// ==========================================

// Submit pendaftaran PPDB + upload dokumen
export async function submitPPDB(applicantData, documentFiles) {
  // 1. Insert data pendaftar
  const { data: applicant, error: appError } = await supabase
    .from('ppdb_applicants')
    .insert([{
      ...applicantData,
      registration_number: `PPDB${Date.now()}${Math.floor(Math.random() * 1000)}`
    }])
    .select()
    .single();

  if (appError) throw appError;

  // 2. Upload dokumen jika ada
  if (documentFiles && documentFiles.length > 0) {
    for (const fileObj of documentFiles) {
      const filePath = `${applicant.id}/${Date.now()}_${fileObj.file.name}`;
      
      const { error: uploadError } = await supabase.storage
        .from('ppdb-documents')
        .upload(filePath, fileObj.file);

      if (!uploadError) {
        const { data: { publicUrl } } = supabase.storage
          .from('ppdb-documents')
          .getPublicUrl(filePath);
        
        await supabase.from('ppdb_documents').insert([{
          applicant_id: applicant.id,
          document_type: fileObj.type,
          file_url: publicUrl
        }]);
      }
    }
  }

  return applicant;
}

// ==========================================
// UPDATE STATUS (ADMIN)
// ==========================================

// Update status pendaftar (VERIFIED / REJECTED)
export async function updateApplicantStatus(id, status) {
  const { data, error } = await supabase
    .from('ppdb_applicants')
    .update({ status })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}