import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { usePPDB } from '../hooks/usePPDB';
import { submitPPDB } from '../services/ppdbService';
import { 
  Upload, X, CheckCircle, GraduationCap, ChevronRight, 
  User, Mail, Phone, Hash, Users, MapPin, FileText, 
  ArrowLeft, Copy, Download, Shield, Sparkles
} from 'lucide-react';

export default function PPDBDaftar() {
  const navigate = useNavigate();
  const {
    formData, documentFiles, loading, error,
    setLoading, setError, updateField, addDocument, removeDocument
  } = usePPDB();

  const [success, setSuccess] = useState(false);
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [step, setStep] = useState(1);

  const documentTypes = [
    { value: 'KK', label: 'Kartu Keluarga (KK)', icon: FileText },
    { value: 'IJAZAH', label: 'Ijazah / SKL', icon: GraduationCap },
    { value: 'AKTA', label: 'Akta Kelahiran', icon: Shield }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const result = await submitPPDB(formData, documentFiles);
      setRegistrationNumber(result.registration_number);
      setSuccess(true);
    } catch (err) {
      setError(err.message || 'Gagal mendaftar. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (type, e) => {
    const file = e.target.files[0];
    if (file) {
      const existingIndex = documentFiles.findIndex(doc => doc.type === type);
      if (existingIndex >= 0) removeDocument(existingIndex);
      addDocument(type, file);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(registrationNumber);
    alert('Nomor pendaftaran berhasil disalin!');
  };

  // SUCCESS VIEW
  if (success) {
    return (
      <div className="min-h-screen bg-brand-dark">
        <Navbar />
        <div className="pt-32 pb-24 px-6 flex items-center justify-center min-h-screen">
          <div className="max-w-2xl w-full relative">
            {/* Background Glow */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-brand-green/20 rounded-full blur-[100px]" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-brand-orange/10 rounded-full blur-[100px]" />
            
            {/* Card */}
            <div className="relative bg-brand-light rounded-[3rem] shadow-[0_20px_60px_rgba(0,0,0,0.2)] p-12 text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-brand-green to-brand-green/80 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_10px_30px_rgba(46,125,50,0.3)]">
                <CheckCircle size={44} className="text-white" />
              </div>
              
              <h2 className="font-heading text-4xl font-semibold text-brand-dark mb-3">
                Pendaftaran Berhasil!
              </h2>
              <p className="text-brand-dark/50 text-lg mb-8 max-w-md mx-auto leading-relaxed">
                Data Anda telah berhasil kami terima. Berikut nomor pendaftaran Anda:
              </p>
              
              {/* Registration Number */}
              <div className="bg-white border-2 border-brand-orange/20 rounded-2xl p-6 mb-4 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-dark/40 mb-2">
                  Nomor Pendaftaran
                </p>
                <p className="font-mono text-3xl font-bold text-brand-orange tracking-wider">
                  {registrationNumber}
                </p>
              </div>
              
              {/* Action Buttons */}
              <div className="flex gap-3 justify-center mb-8">
                <button
                  onClick={copyToClipboard}
                  className="flex items-center gap-2 px-4 py-2 bg-brand-dark/5 hover:bg-brand-dark/10 rounded-full text-sm font-medium text-brand-dark transition-colors"
                >
                  <Copy size={16} />
                  Salin
                </button>
              </div>
              
              <p className="text-brand-dark/40 text-sm mb-10 max-w-md mx-auto">
                ⚠️ Simpan nomor ini baik-baik. Anda memerlukannya untuk mengecek status seleksi.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => navigate('/ppdb-cek-status')}
                  className="bg-brand-orange hover:bg-brand-orange/90 text-white font-semibold py-4 px-8 rounded-full shadow-[0_10px_20px_rgba(242,106,33,0.3)] transition-all hover:-translate-y-1"
                >
                  Cek Status Pendaftaran
                </button>
                <Link 
                  to="/"
                  className="bg-white hover:bg-brand-dark/5 text-brand-dark font-semibold py-4 px-8 rounded-full border-2 border-brand-dark/10 transition-all hover:border-brand-dark/20"
                >
                  Kembali ke Beranda
                </Link>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // FORM VIEW
  return (
    <div className="min-h-screen bg-brand-dark">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 -right-20 w-[500px] h-[500px] bg-brand-orange/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-brand-yellow/10 rounded-full blur-[100px]" />
        </div>
        <div className="container relative z-10 mx-auto px-6 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm">
            <GraduationCap size={32} className="text-brand-orange" />
          </div>
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-semibold text-white mb-6 tracking-tight">
            Formulir <span className="text-brand-orange">PPDB</span>
          </h1>
          <p className="text-lg md:text-xl text-white/60 font-light max-w-2xl mx-auto">
            Lengkapi data diri Anda dengan benar untuk mendaftar sebagai peserta didik baru.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="bg-brand-light rounded-t-section relative z-20 shadow-[0_-20px_60px_rgba(0,0,0,0.1)]">
        <div className="container mx-auto px-6 py-20">
          <div className="max-w-3xl mx-auto">
            
            {/* Step Indicator */}
            <div className="flex items-center justify-center gap-4 mb-12">
              {[1, 2].map((s) => (
                <button
                  key={s}
                  onClick={() => setStep(s)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium text-sm transition-all ${
                    step === s
                      ? 'bg-brand-orange text-white shadow-lg shadow-brand-orange/20'
                      : 'bg-white text-brand-dark/40 border border-brand-dark/10 hover:border-brand-dark/20'
                  }`}
                >
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    step === s ? 'bg-white text-brand-orange' : 'bg-brand-dark/10'
                  }`}>
                    {s}
                  </span>
                  {s === 1 ? 'Data Diri' : 'Dokumen'}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit}>
              <div className="bg-white rounded-[3rem] shadow-sm border border-brand-dark/5 p-8 md:p-12 relative overflow-hidden">
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-brand-orange/5 rounded-full blur-3xl" />
                
                {error && (
                  <div className="bg-brand-red/5 text-brand-red px-6 py-4 rounded-2xl mb-8 border border-brand-red/10 flex items-start gap-3">
                    <X size={20} className="shrink-0 mt-0.5" />
                    <span className="text-sm font-medium">{error}</span>
                  </div>
                )}

                {/* STEP 1: Data Diri */}
                {step === 1 && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="md:col-span-2">
                        <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-dark/50 mb-2">
                          <User size={14} /> Nama Lengkap *
                        </label>
                        <input
                          type="text" required
                          value={formData.full_name}
                          onChange={(e) => updateField('full_name', e.target.value)}
                          className="w-full px-5 py-4 bg-brand-dark/[0.03] border-2 border-transparent rounded-2xl focus:bg-white focus:border-brand-orange focus:ring-0 transition-all outline-none font-medium"
                          placeholder="Sesuai Akta Kelahiran"
                        />
                      </div>

                      <div>
                        <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-dark/50 mb-2">
                          <Hash size={14} /> NISN *
                        </label>
                        <input
                          type="text" required
                          value={formData.nisn}
                          onChange={(e) => updateField('nisn', e.target.value)}
                          className="w-full px-5 py-4 bg-brand-dark/[0.03] border-2 border-transparent rounded-2xl focus:bg-white focus:border-brand-orange focus:ring-0 transition-all outline-none font-medium"
                          placeholder="10 digit"
                          maxLength={10} pattern="[0-9]{10}"
                        />
                      </div>

                      <div>
                        <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-dark/50 mb-2">
                          <Mail size={14} /> Email *
                        </label>
                        <input
                          type="email" required
                          value={formData.email}
                          onChange={(e) => updateField('email', e.target.value)}
                          className="w-full px-5 py-4 bg-brand-dark/[0.03] border-2 border-transparent rounded-2xl focus:bg-white focus:border-brand-orange focus:ring-0 transition-all outline-none font-medium"
                          placeholder="contoh@email.com"
                        />
                      </div>

                      <div>
                        <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-dark/50 mb-2">
                          <Users size={14} /> Jenis Kelamin *
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                          {['L', 'P'].map((g) => (
                            <button
                              key={g} type="button"
                              onClick={() => updateField('gender', g)}
                              className={`py-4 rounded-2xl font-medium text-sm transition-all border-2 ${
                                formData.gender === g
                                  ? 'border-brand-orange bg-brand-orange/5 text-brand-orange'
                                  : 'border-transparent bg-brand-dark/[0.03] text-brand-dark/60 hover:border-brand-dark/10'
                              }`}
                            >
                              {g === 'L' ? '👦 Laki-laki' : '👧 Perempuan'}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-dark/50 mb-2">
                          <Phone size={14} /> No. Telepon/WA *
                        </label>
                        <input
                          type="tel" required
                          value={formData.phone}
                          onChange={(e) => updateField('phone', e.target.value)}
                          className="w-full px-5 py-4 bg-brand-dark/[0.03] border-2 border-transparent rounded-2xl focus:bg-white focus:border-brand-orange focus:ring-0 transition-all outline-none font-medium"
                          placeholder="08123456789"
                        />
                      </div>

                      <div>
                        <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-dark/50 mb-2">
                          <MapPin size={14} /> Jalur Pendaftaran *
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            { value: 'ZONASI', label: 'Zonasi' },
                            { value: 'PRESTASI', label: 'Prestasi' },
                            { value: 'AFIRMASI', label: 'Afirmasi' }
                          ].map((t) => (
                            <button
                              key={t.value} type="button"
                              onClick={() => updateField('track', t.value)}
                              className={`py-3 rounded-xl font-medium text-xs transition-all border-2 ${
                                formData.track === t.value
                                  ? 'border-brand-orange bg-brand-orange/5 text-brand-orange'
                                  : 'border-transparent bg-brand-dark/[0.03] text-brand-dark/60 hover:border-brand-dark/10'
                              }`}
                            >
                              {t.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-4">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="w-full bg-brand-dark hover:bg-brand-dark/90 text-white font-semibold py-4 rounded-full transition-all hover:-translate-y-0.5"
                      >
                        Lanjut Upload Dokumen <ChevronRight size={20} className="inline ml-1" />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 2: Upload Dokumen */}
                {step === 2 && (
                  <div className="space-y-6">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="flex items-center gap-2 text-brand-dark/50 hover:text-brand-dark transition-colors text-sm font-medium mb-4"
                    >
                      <ArrowLeft size={16} /> Kembali
                    </button>

                    <h3 className="font-heading text-xl font-semibold text-brand-dark">Upload Dokumen</h3>
                    <p className="text-brand-dark/40 text-sm">Format: PDF, JPG, JPEG (Maks. 2MB)</p>

                    <div className="space-y-4">
                      {documentTypes.map((docType) => {
                        const uploadedDoc = documentFiles.find(doc => doc.type === docType.value);
                        const DocIcon = docType.icon;

                        return (
                          <div key={docType.value}>
                            {uploadedDoc ? (
                              <div className="flex items-center justify-between p-5 bg-brand-green/5 border-2 border-brand-green/20 rounded-2xl">
                                <div className="flex items-center gap-4">
                                  <div className="w-12 h-12 rounded-xl bg-brand-green/10 flex items-center justify-center text-brand-green">
                                    <CheckCircle size={22} />
                                  </div>
                                  <div>
                                    <p className="text-sm font-semibold text-brand-dark">{docType.label}</p>
                                    <p className="text-xs text-brand-dark/40">{uploadedDoc.file.name}</p>
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => removeDocument(documentFiles.findIndex(doc => doc.type === docType.value))}
                                  className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-brand-red/10 text-brand-dark/30 hover:text-brand-red transition-all"
                                >
                                  <X size={18} />
                                </button>
                              </div>
                            ) : (
                              <div>
                                <input
                                  type="file"
                                  accept=".pdf,.jpg,.jpeg"
                                  onChange={(e) => handleFileChange(docType.value, e)}
                                  className="hidden"
                                  id={`file-${docType.value}`}
                                />
                                <label
                                  htmlFor={`file-${docType.value}`}
                                  className="flex items-center gap-5 p-6 border-2 border-dashed border-brand-dark/10 rounded-2xl cursor-pointer hover:border-brand-orange/50 hover:bg-brand-orange/[0.02] transition-all group"
                                >
                                  <div className="w-14 h-14 rounded-2xl bg-brand-dark/[0.03] group-hover:bg-brand-orange/10 flex items-center justify-center text-brand-dark/30 group-hover:text-brand-orange transition-all shrink-0">
                                    <DocIcon size={24} />
                                  </div>
                                  <div>
                                    <p className="font-semibold text-brand-dark group-hover:text-brand-orange transition-colors">
                                      {docType.label}
                                    </p>
                                    <p className="text-sm text-brand-dark/40 mt-1">
                                      Klik untuk upload • PDF/JPG • Maks 2MB
                                    </p>
                                  </div>
                                  <Upload size={20} className="ml-auto text-brand-dark/20 group-hover:text-brand-orange transition-colors" />
                                </label>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-3 bg-brand-orange hover:bg-brand-orange/90 text-white font-bold py-5 rounded-full shadow-[0_10px_30px_rgba(242,106,33,0.3)] transition-all hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                    >
                      {loading ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-2 border-white/20 border-t-white" />
                          Memproses Pendaftaran...
                        </>
                      ) : (
                        <>
                          <Sparkles size={20} />
                          Kirim Pendaftaran
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}