import { useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { getApplicantByRegistrationNumber, getApplicantByNISN } from '../services/ppdbService';
import { getGenderLabel, getTrackLabel } from '../lib/utils';
import { Search, Info, Loader2, CheckCircle, SearchCode } from 'lucide-react';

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
    <div className="min-h-screen bg-brand-dark flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative pt-32 pb-24 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-brand-orange/20 rounded-full blur-[100px] mix-blend-screen"></div>
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-brand-yellow/10 rounded-full blur-[120px] mix-blend-screen"></div>
        </div>
        <div className="container relative z-10 mx-auto px-6 lg:px-12 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 border border-white/10 mb-8">
            <SearchCode size={28} className="text-brand-orange" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">Status <span className="text-brand-orange">PPDB</span></h1>
          <p className="text-lg md:text-xl font-light text-white/70 max-w-2xl mx-auto">
            Gunakan Nomor Pendaftaran atau NISN untuk melihat hasil seleksi penerimaan.
          </p>
        </div>
      </div>

      <main className="flex-grow bg-brand-light relative z-20 rounded-t-[4rem] px-6 py-20 shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
        <div className="container mx-auto">
          <div className="max-w-2xl mx-auto">
            
            {/* Info jika lupa nomor */}
            <div className="bg-brand-yellow/10 border border-brand-yellow/20 rounded-2xl p-5 mb-8 flex items-start gap-4">
              <Info size={20} className="text-brand-yellow shrink-0 mt-0.5" />
              <p className="text-brand-dark/70 text-sm leading-relaxed">
                <strong className="text-brand-dark">Lupa nomor pendaftaran?</strong> Anda bisa mengganti opsi pencarian di bawah menggunakan NISN (Nomor Induk Siswa Nasional).
              </p>
            </div>
            
            <div className="bg-white rounded-[3rem] shadow-sm border border-brand-dark/5 p-8 md:p-12 mb-12">
              {/* Pilihan tipe pencarian */}
              <div className="flex gap-6 mb-8 border-b border-brand-dark/5 pb-6">
                <label className={`flex items-center gap-3 cursor-pointer transition-colors ${searchType === 'registration' ? 'text-brand-orange' : 'text-brand-dark/50 hover:text-brand-dark'}`}>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${searchType === 'registration' ? 'border-brand-orange' : 'border-brand-dark/20'}`}>
                    {searchType === 'registration' && <div className="w-2.5 h-2.5 bg-brand-orange rounded-full"></div>}
                  </div>
                  <input
                    type="radio"
                    checked={searchType === 'registration'}
                    onChange={() => {
                      setSearchType('registration');
                      setSearchValue('');
                      setApplicant(null);
                      setError(null);
                    }}
                    className="hidden"
                  />
                  <span className="text-sm font-bold tracking-widest uppercase">No. Pendaftaran</span>
                </label>
                
                <label className={`flex items-center gap-3 cursor-pointer transition-colors ${searchType === 'nisn' ? 'text-brand-orange' : 'text-brand-dark/50 hover:text-brand-dark'}`}>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${searchType === 'nisn' ? 'border-brand-orange' : 'border-brand-dark/20'}`}>
                    {searchType === 'nisn' && <div className="w-2.5 h-2.5 bg-brand-orange rounded-full"></div>}
                  </div>
                  <input
                    type="radio"
                    checked={searchType === 'nisn'}
                    onChange={() => {
                      setSearchType('nisn');
                      setSearchValue('');
                      setApplicant(null);
                      setError(null);
                    }}
                    className="hidden"
                  />
                  <span className="text-sm font-bold tracking-widest uppercase">NISN</span>
                </label>
              </div>

              <form onSubmit={handleCheck}>
                <label className="block text-xs font-bold uppercase tracking-widest text-brand-dark/50 mb-3">
                  {searchType === 'registration' ? 'Masukkan Nomor Pendaftaran' : 'Masukkan NISN (10 digit)'}
                </label>
                <div className="flex flex-col sm:flex-row gap-4">
                  <input
                    type="text"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    placeholder={
                      searchType === 'registration' 
                        ? 'Contoh: PPDB123456...' 
                        : 'Contoh: 0123456789'
                    }
                    className="flex-1 px-6 py-4 bg-brand-dark/5 border-transparent rounded-[1.5rem] focus:bg-white focus:ring-2 focus:ring-brand-orange focus:border-transparent transition-all outline-none font-medium text-brand-dark"
                    maxLength={searchType === 'nisn' ? 10 : undefined}
                  />
                  <button 
                    type="submit" 
                    disabled={loading}
                    className="bg-brand-orange hover:bg-brand-orange/90 text-white font-bold py-4 px-8 rounded-full shadow-[0_10px_20px_rgba(242,106,33,0.3)] transition-transform hover:-translate-y-1 disabled:opacity-60 disabled:hover:translate-y-0 flex items-center justify-center gap-2"
                  >
                    {loading ? <Loader2 size={20} className="animate-spin" /> : <Search size={20} />}
                    {loading ? 'Mencari...' : 'Cek Status'}
                  </button>
                </div>
              </form>
              
              {error && (
                <div className="mt-6 p-4 bg-brand-red/10 border border-brand-red/20 text-brand-red rounded-2xl text-sm font-medium">
                  {error}
                </div>
              )}
            </div>

            {applicant && (
              <div className="bg-white rounded-[3rem] shadow-[0_20px_40px_rgba(0,0,0,0.05)] border border-brand-dark/5 p-8 md:p-12 animate-fade-in-up">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4 border-b border-brand-dark/5 pb-6">
                  <h2 className="text-2xl font-bold text-brand-dark">Data Peserta</h2>
                  <div className="scale-110 origin-left sm:origin-right">
                    <Badge status={applicant.status} />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-brand-dark/40 mb-1">Nomor Pendaftaran</label>
                    <p className="font-bold text-brand-orange text-xl tracking-wider">{applicant.registration_number}</p>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-brand-dark/40 mb-1">Nama Lengkap</label>
                    <p className="font-bold text-brand-dark text-lg">{applicant.full_name}</p>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-brand-dark/40 mb-1">NISN</label>
                    <p className="font-medium text-brand-dark/80 text-lg">{applicant.nisn}</p>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-brand-dark/40 mb-1">Email</label>
                    <p className="font-medium text-brand-dark/80">{applicant.email || '-'}</p>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-brand-dark/40 mb-1">Jenis Kelamin</label>
                    <p className="font-medium text-brand-dark/80">{getGenderLabel(applicant.gender)}</p>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-brand-dark/40 mb-1">Jalur Pendaftaran</label>
                    <p className="font-medium text-brand-dark/80">{getTrackLabel(applicant.track)}</p>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-brand-dark/40 mb-1">No. Telepon</label>
                    <p className="font-medium text-brand-dark/80">{applicant.phone}</p>
                  </div>
                </div>

                {applicant.ppdb_documents && applicant.ppdb_documents.length > 0 && (
                  <div className="mt-10 pt-8 border-t border-brand-dark/5">
                    <h3 className="font-bold text-brand-dark mb-6">Dokumen Pendukung</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {applicant.ppdb_documents.map((doc) => (
                        <div key={doc.id} className="flex items-center gap-4 p-4 rounded-2xl bg-brand-dark/5 border border-transparent hover:border-brand-dark/10 transition-colors">
                          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand-dark/40 shrink-0">
                            <CheckCircle size={18} className="text-brand-green" />
                          </div>
                          <div className="overflow-hidden flex-1">
                            <span className="block text-sm font-bold text-brand-dark">
                              {doc.document_type === 'KK' && 'Kartu Keluarga'}
                              {doc.document_type === 'IJAZAH' && 'Ijazah/SKL'}
                              {doc.document_type === 'AKTA' && 'Akta Kelahiran'}
                            </span>
                            <a
                              href={doc.file_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-brand-orange hover:text-brand-orange/80 text-xs font-bold uppercase tracking-widest mt-1 inline-block transition-colors"
                            >
                              Lihat File
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}