import { useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { getApplicantByRegistrationNumber, getApplicantByNISN } from '../services/ppdbService';
import { getGenderLabel, getTrackLabel } from '../lib/utils';
import { Search } from 'lucide-react';

export default function PPDBCekStatus() {
  const [searchType, setSearchType] = useState('registration');
  const [searchValue, setSearchValue] = useState('');
  const [applicant, setApplicant] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleCheck = async (e) => {
    e.preventDefault();
    
    if (!searchValue.trim()) {
      setError('Masukkan nomor pendaftaran atau NISN');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      let data;
      if (searchType === 'registration') {
        data = await getApplicantByRegistrationNumber(searchValue);
      } else {
        data = await getApplicantByNISN(searchValue);
      }
      
      if (!data) {
        setError('Data tidak ditemukan. Periksa kembali input Anda.');
        setApplicant(null);
      } else {
        setApplicant(data);
      }
    } catch (err) {
      setError('Terjadi kesalahan. Silakan coba lagi.');
      setApplicant(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold mb-4">Cek Status Pendaftaran</h1>
          
          {/* Info jika lupa nomor */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <p className="text-yellow-800 text-sm">
              💡 <strong>Lupa nomor pendaftaran?</strong> Gunakan NISN untuk mencari data pendaftaran Anda.
            </p>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            {/* Pilihan tipe pencarian */}
            <div className="flex gap-4 mb-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={searchType === 'registration'}
                  onChange={() => {
                    setSearchType('registration');
                    setSearchValue('');
                    setApplicant(null);
                    setError(null);
                  }}
                  className="text-blue-600"
                />
                <span className="text-sm">Nomor Pendaftaran</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={searchType === 'nisn'}
                  onChange={() => {
                    setSearchType('nisn');
                    setSearchValue('');
                    setApplicant(null);
                    setError(null);
                  }}
                  className="text-blue-600"
                />
                <span className="text-sm">NISN</span>
              </label>
            </div>

            <form onSubmit={handleCheck}>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {searchType === 'registration' ? 'Nomor Pendaftaran' : 'NISN (10 digit)'}
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  placeholder={
                    searchType === 'registration' 
                      ? 'Masukkan nomor pendaftaran (contoh: PPDB123456...)' 
                      : 'Masukkan NISN (10 digit)'
                  }
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  maxLength={searchType === 'nisn' ? 10 : undefined}
                />
                <Button type="submit" disabled={loading}>
                  <Search size={20} className="mr-2" />
                  {loading ? 'Mencari...' : 'Cek'}
                </Button>
              </div>
            </form>
            
            {error && (
              <div className="mt-4 p-4 bg-red-50 text-red-600 rounded-lg text-sm">
                {error}
              </div>
            )}
          </div>

          {applicant && (
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">Informasi Pendaftar</h2>
                <Badge status={applicant.status} />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-600">Nomor Pendaftaran</label>
                  <p className="font-semibold text-blue-600 text-lg">{applicant.registration_number}</p>
                </div>
                <div>
                  <label className="block text-sm text-gray-600">Nama Lengkap</label>
                  <p className="font-semibold">{applicant.full_name}</p>
                </div>
                <div>
                  <label className="block text-sm text-gray-600">NISN</label>
                  <p className="font-semibold">{applicant.nisn}</p>
                </div>
                <div>
                  <label className="block text-sm text-gray-600">Email</label>
                  <p className="font-semibold">{applicant.email || '-'}</p>
                </div>
                <div>
                  <label className="block text-sm text-gray-600">Jenis Kelamin</label>
                  <p className="font-semibold">{getGenderLabel(applicant.gender)}</p>
                </div>
                <div>
                  <label className="block text-sm text-gray-600">Jalur</label>
                  <p className="font-semibold">{getTrackLabel(applicant.track)}</p>
                </div>
                <div>
                  <label className="block text-sm text-gray-600">No. Telepon</label>
                  <p className="font-semibold">{applicant.phone}</p>
                </div>
                <div>
                  <label className="block text-sm text-gray-600">Status</label>
                  <Badge status={applicant.status} />
                </div>
              </div>

              {applicant.ppdb_documents && applicant.ppdb_documents.length > 0 && (
                <div className="mt-8 pt-6 border-t">
                  <h3 className="font-semibold mb-4">Dokumen Terupload</h3>
                  <div className="space-y-2">
                    {applicant.ppdb_documents.map((doc) => (
                      <div key={doc.id} className="flex items-center gap-2">
                        <span className="text-sm text-gray-600">
                          {doc.document_type === 'KK' && 'Kartu Keluarga'}
                          {doc.document_type === 'IJAZAH' && 'Ijazah/SKL'}
                          {doc.document_type === 'AKTA' && 'Akta Kelahiran'}
                          :
                        </span>
                        <a
                          href={doc.file_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline text-sm"
                        >
                          Lihat Dokumen
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}