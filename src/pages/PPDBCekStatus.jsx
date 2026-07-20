import { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { getApplicantByRegistrationNumber } from '../services/ppdbService';
import { getStatusBadge, getGenderLabel, getTrackLabel } from '../lib/utils';
import { Search } from 'lucide-react';

export default function PPDBCekStatus() {
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [applicant, setApplicant] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleCheck = async (e) => {
    e.preventDefault();
    
    if (!registrationNumber.trim()) {
      setError('Masukkan nomor pendaftaran');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await getApplicantByRegistrationNumber(registrationNumber);
      setApplicant(data);
    } catch (err) {
      setError('Nomor pendaftaran tidak ditemukan');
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
          <h1 className="text-3xl font-bold mb-8">Cek Status Pendaftaran</h1>
          
          {/* Search Form */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <form onSubmit={handleCheck}>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nomor Pendaftaran
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={registrationNumber}
                  onChange={(e) => setRegistrationNumber(e.target.value)}
                  placeholder="Masukkan nomor pendaftaran"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <Button type="submit" disabled={loading}>
                  <Search size={20} className="mr-2" />
                  {loading ? 'Mencari...' : 'Cek'}
                </Button>
              </div>
            </form>
            
            {error && (
              <div className="mt-4 p-4 bg-red-50 text-red-600 rounded-lg">
                {error}
              </div>
            )}
          </div>

          {/* Result */}
          {applicant && (
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">Informasi Pendaftar</h2>
                <Badge status={applicant.status} />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-600">Nama Lengkap</label>
                  <p className="font-semibold">{applicant.full_name}</p>
                </div>
                <div>
                  <label className="block text-sm text-gray-600">NISN</label>
                  <p className="font-semibold">{applicant.nisn}</p>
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

              {/* Documents */}
              {applicant.ppdb_documents && applicant.ppdb_documents.length > 0 && (
                <div className="mt-8">
                  <h3 className="font-semibold mb-4">Dokumen Terupload</h3>
                  <div className="space-y-2">
                    {applicant.ppdb_documents.map((doc) => (
                      <div key={doc.id} className="flex items-center gap-2">
                        <span className="text-sm text-gray-600">
                          {doc.document_type}:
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