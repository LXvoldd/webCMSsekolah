import { supabase } from '../lib/supabaseClient';

export async function getApplicants() {
  const { data, error } = await supabase
    .from('ppdb_applicants')
    .select('*, ppdb_documents(*)')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

export async function getApplicantByRegistrationNumber(registrationNumber) {
  const { data, error } = await supabase
    .from('ppdb_applicants')
    .select('*, ppdb_documents(*)')
    .eq('registration_number', registrationNumber)
    .single();

  if (error) throw error;
  return data;
}

export async function submitPPDB(applicantData, documentFiles) {
  const { data: applicant, error: appError } = await supabase
    .from('ppdb_applicants')
    .insert([{
      ...applicantData,
      registration_number: `PPDB${Date.now()}${Math.floor(Math.random() * 1000)}`
    }])
    .select()
    .single();

  if (appError) throw appError;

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