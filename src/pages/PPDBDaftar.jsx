import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/ui/Button';
import { usePPDB } from '../hooks/usePPDB';
import { submitPPDB } from '../services/ppdbService';
import { Upload, X, CheckCircle } from 'lucide-react';

export default function PPDBDaftar() {
    const navigate = useNavigate();
    const {
        formData,
        documentFiles,
        loading,
        error,
        setLoading,
        setError,
        updateField,
        addDocument,
        removeDocument
    } = usePPDB();

    const [success, setSuccess] = useState(false);
    const [registrationNumber, setRegistrationNumber] = useState('');

    const documentTypes = [
        { value: 'KK', label: 'Kartu Keluarga (KK)' },
        { value: 'IJAZAH', label: 'Ijazah/SKL' },
        { value: 'AKTA', label: 'Akta Kelahiran' }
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
            if (existingIndex >= 0) {
                removeDocument(existingIndex);
            }
            addDocument(type, file);
        }
    };

    if (success) {
        return (
            <div className="min-h-screen bg-gray-50">
                <Navbar />
                <div className="container mx-auto px-4 py-16">
                    <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-8 text-center">
                        <CheckCircle size={64} className="mx-auto text-green-500 mb-4" />
                        <h2 className="text-2xl font-bold mb-4">Pendaftaran Berhasil!</h2>
                        <p className="text-gray-600 mb-6">
                            Nomor Pendaftaran Anda:
                        </p>
                        <div className="bg-blue-50 text-blue-600 text-2xl font-bold py-4 rounded-lg mb-6">
                            {registrationNumber}
                        </div>
                        <p className="text-gray-600 mb-8">
                            Simpan nomor pendaftaran ini untuk mengecek status kelulusan Anda.
                        </p>
                        <Button onClick={() => navigate('/ppdb-cek-status')}>  {/* ✅ SUDAH DIPERBAIKI */}
                            Cek Status Pendaftaran
                        </Button>
                    </div>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <main className="container mx-auto px-4 py-8">
                <div className="max-w-2xl mx-auto">
                    <h1 className="text-3xl font-bold mb-8">Formulir Pendaftaran PPDB</h1>

                    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-8">
                        {error && (
                            <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6">
                                {error}
                            </div>
                        )}

                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Nama Lengkap *
                            </label>
                            <input
                                type="text"
                                required
                                value={formData.full_name}
                                onChange={(e) => updateField('full_name', e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Masukkan nama lengkap"
                            />
                        </div>

                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                NISN *
                            </label>
                            <input
                                type="text"
                                required
                                value={formData.nisn}
                                onChange={(e) => updateField('nisn', e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Masukkan NISN (10 digit)"
                                maxLength={10}
                                pattern="[0-9]{10}"
                            />
                        </div>

                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Email *
                            </label>
                            <input
                                type="email"
                                required
                                value={formData.email}
                                onChange={(e) => updateField('email', e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="contoh@email.com"
                            />
                        </div>

                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Jenis Kelamin *
                            </label>
                            <select
                                value={formData.gender}
                                onChange={(e) => updateField('gender', e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="L">Laki-laki</option>
                                <option value="P">Perempuan</option>
                            </select>
                        </div>

                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Nomor Telepon *
                            </label>
                            <input
                                type="tel"
                                required
                                value={formData.phone}
                                onChange={(e) => updateField('phone', e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Contoh: 08123456789"
                            />
                        </div>

                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Jalur Pendaftaran *
                            </label>
                            <select
                                value={formData.track}
                                onChange={(e) => updateField('track', e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="ZONASI">Jalur Zonasi</option>
                                <option value="PRESTASI">Jalur Prestasi</option>
                                <option value="AFIRMASI">Jalur Afirmasi</option>
                            </select>
                        </div>

                        <div className="mb-8">
                            <label className="block text-sm font-medium text-gray-700 mb-4">
                                Upload Dokumen (PDF/JPG, max 2MB)
                            </label>

                            {documentTypes.map((docType) => {
                                const uploadedDoc = documentFiles.find(doc => doc.type === docType.value);

                                return (
                                    <div key={docType.value} className="mb-4">
                                        <label className="block text-sm text-gray-600 mb-2">
                                            {docType.label}
                                        </label>

                                        {uploadedDoc ? (
                                            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                                                <div className="flex items-center gap-2">
                                                    <CheckCircle size={20} className="text-green-500" />
                                                    <span className="text-sm">{uploadedDoc.file.name}</span>
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={() => removeDocument(
                                                        documentFiles.findIndex(doc => doc.type === docType.value)
                                                    )}
                                                    className="text-red-500 hover:text-red-700"
                                                >
                                                    <X size={18} />
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="relative">
                                                <input
                                                    type="file"
                                                    accept=".pdf,.jpg,.jpeg"
                                                    onChange={(e) => handleFileChange(docType.value, e)}
                                                    className="hidden"
                                                    id={`file-${docType.value}`}
                                                />
                                                <label
                                                    htmlFor={`file-${docType.value}`}
                                                    className="flex items-center gap-2 p-3 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500"
                                                >
                                                    <Upload size={20} />
                                                    <span className="text-sm text-gray-600">
                                                        Klik untuk upload
                                                    </span>
                                                </label>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full"
                        >
                            {loading ? (
                                <div className="flex items-center gap-2">
                                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                    Mendaftarkan...
                                </div>
                            ) : (
                                'Daftar Sekarang'
                            )}
                        </Button>
                    </form>
                </div>
            </main>

            <Footer />
        </div>
    );
}