import { useState } from 'react';
import { Send, User, Mail, Phone, MessageSquare, FileText, Loader2, CheckCircle } from 'lucide-react';
import { sendContactMessage } from '../../services/contactService';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    sender_name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError('');
  };

  const validateForm = () => {
    if (!formData.sender_name.trim()) return 'Nama wajib diisi';
    if (!formData.email.trim()) return 'Email wajib diisi';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) return 'Format email tidak valid';
    if (!formData.subject.trim()) return 'Subjek wajib diisi';
    if (!formData.message.trim()) return 'Pesan wajib diisi';
    if (formData.message.trim().length < 10) return 'Pesan minimal 10 karakter';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError('');

    try {
      await sendContactMessage(formData);
      setSuccess(true);
      setFormData({ sender_name: '', email: '', phone: '', subject: '', message: '' });
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      setError('Gagal mengirim pesan. Silakan coba lagi.');
      console.error('Error sending message:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Success Alert */}
      {success && (
        <div className="flex items-center gap-3 bg-brand-green/10 border border-brand-green/20 text-brand-green px-4 py-3 rounded-2xl">
          <CheckCircle size={20} />
          <span className="font-medium text-sm">Pesan berhasil dikirim! Kami akan segera merespon.</span>
        </div>
      )}

      {/* Error Alert */}
      {error && (
        <div className="bg-brand-red/10 border border-brand-red/20 text-brand-red px-4 py-3 rounded-2xl text-sm font-medium">
          {error}
        </div>
      )}

      {/* Name & Email Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-brand-dark/50 mb-2">
            Nama Lengkap *
          </label>
          <div className="relative">
            <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-dark/30" />
            <input
              type="text"
              required
              value={formData.sender_name}
              onChange={(e) => handleChange('sender_name', e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-brand-dark/5 border-transparent rounded-[1.5rem] focus:bg-white focus:ring-2 focus:ring-brand-orange focus:border-transparent transition-all outline-none font-medium text-brand-dark"
              placeholder="Masukkan nama Anda"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-brand-dark/50 mb-2">
            Email *
          </label>
          <div className="relative">
            <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-dark/30" />
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-brand-dark/5 border-transparent rounded-[1.5rem] focus:bg-white focus:ring-2 focus:ring-brand-orange focus:border-transparent transition-all outline-none font-medium text-brand-dark"
              placeholder="email@contoh.com"
            />
          </div>
        </div>
      </div>

      {/* Phone & Subject Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-brand-dark/50 mb-2">
            No. Telepon
          </label>
          <div className="relative">
            <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-dark/30" />
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-brand-dark/5 border-transparent rounded-[1.5rem] focus:bg-white focus:ring-2 focus:ring-brand-orange focus:border-transparent transition-all outline-none font-medium text-brand-dark"
              placeholder="08xx-xxxx-xxxx"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-brand-dark/50 mb-2">
            Subjek *
          </label>
          <div className="relative">
            <FileText size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-dark/30" />
            <input
              type="text"
              required
              value={formData.subject}
              onChange={(e) => handleChange('subject', e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-brand-dark/5 border-transparent rounded-[1.5rem] focus:bg-white focus:ring-2 focus:ring-brand-orange focus:border-transparent transition-all outline-none font-medium text-brand-dark"
              placeholder="Perihal pesan Anda"
            />
          </div>
        </div>
      </div>

      {/* Message */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-widest text-brand-dark/50 mb-2">
          Pesan *
        </label>
        <div className="relative">
          <MessageSquare size={18} className="absolute left-4 top-4 text-brand-dark/30" />
          <textarea
            required
            value={formData.message}
            onChange={(e) => handleChange('message', e.target.value)}
            rows={5}
            className="w-full pl-12 pr-4 py-3.5 bg-brand-dark/5 border-transparent rounded-[1.5rem] focus:bg-white focus:ring-2 focus:ring-brand-orange focus:border-transparent transition-all outline-none font-medium text-brand-dark resize-none"
            placeholder="Tulis pesan Anda di sini..."
          />
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 bg-brand-orange hover:bg-brand-orange/90 text-white font-bold py-4 px-6 rounded-full transition-transform duration-300 hover:-translate-y-1 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 shadow-[0_10px_20px_rgba(242,106,33,0.3)] mt-8"
      >
        {loading ? (
          <>
            <Loader2 size={20} className="animate-spin" />
            Mengirim...
          </>
        ) : (
          <>
            <Send size={20} />
            Kirim Pesan
          </>
        )}
      </button>
    </form>
  );
}
