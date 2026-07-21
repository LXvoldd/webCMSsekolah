import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginAdmin } from '../services/authService';
import { 
  Lock, Mail, Eye, EyeOff, ArrowRight, Sparkles,
  Shield, Fingerprint, ArrowLeft
} from 'lucide-react';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [shakeError, setShakeError] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validasi cepat
    if (!email.trim() || !password.trim()) {
      setError('Mohon isi email dan password');
      triggerShake();
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await loginAdmin(email, password);
      // Sukses animasi
      setTimeout(() => {
        navigate('/dashboard');
      }, 500);
    } catch (err) {
      setError('Email atau password salah');
      triggerShake();
    } finally {
      setLoading(false);
    }
  };

  const triggerShake = () => {
    setShakeError(true);
    setTimeout(() => setShakeError(false), 600);
  };

  return (
    <div className="min-h-screen bg-brand-dark flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-brand-orange/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-brand-yellow/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-dark/50 rounded-full blur-[150px]" />
      </div>

      {/* Back to Website */}
      <a 
        href="/" 
        className="absolute top-8 left-8 flex items-center gap-2 text-white/50 hover:text-white transition-colors text-sm z-10"
      >
        <ArrowLeft size={16} />
        Kembali ke Website
      </a>

      {/* Login Card */}
      <div className={`relative z-10 w-full max-w-md ${shakeError ? 'animate-shake' : ''}`}>
        {/* Glow Effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-brand-orange/30 to-brand-yellow/30 rounded-[3rem] blur-xl opacity-50" />
        
        <div className="relative bg-white rounded-[2.5rem] shadow-2xl p-8 md:p-10">
          {/* Logo / Icon */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-orange to-brand-orange/80 mb-6 shadow-lg shadow-brand-orange/20">
              <Shield size={36} className="text-white" />
            </div>
            <h1 className="font-heading text-2xl font-semibold text-brand-dark mb-2">
              Admin <span className="text-brand-orange">Panel</span>
            </h1>
            <p className="text-brand-dark/50 text-sm font-light">
              Masuk untuk mengelola konten website
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-brand-red/5 text-brand-red border border-brand-red/10 px-4 py-3 rounded-xl mb-6 text-sm flex items-center gap-2 animate-fade-in">
              <span className="text-lg">⚠️</span>
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Field */}
            <div>
              <label className="block text-xs font-bold text-brand-dark/50 uppercase tracking-wider mb-2">
                Email
              </label>
              <div className={`relative group transition-all duration-300 ${
                focusedField === 'email' ? 'scale-[1.02]' : ''
              }`}>
                <Mail size={18} className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${
                  focusedField === 'email' ? 'text-brand-orange' : 'text-brand-dark/30'
                }`} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  className={`w-full pl-12 pr-4 py-3.5 bg-brand-dark/[0.02] border-2 rounded-xl outline-none transition-all text-sm font-medium ${
                    focusedField === 'email' 
                      ? 'border-brand-orange bg-white shadow-lg shadow-brand-orange/10' 
                      : 'border-transparent hover:border-brand-dark/10'
                  }`}
                  placeholder="admin@sekolah.sch.id"
                  autoComplete="email"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-xs font-bold text-brand-dark/50 uppercase tracking-wider mb-2">
                Password
              </label>
              <div className={`relative group transition-all duration-300 ${
                focusedField === 'password' ? 'scale-[1.02]' : ''
              }`}>
                <Lock size={18} className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${
                  focusedField === 'password' ? 'text-brand-orange' : 'text-brand-dark/30'
                }`} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  className={`w-full pl-12 pr-12 py-3.5 bg-brand-dark/[0.02] border-2 rounded-xl outline-none transition-all text-sm font-medium ${
                    focusedField === 'password' 
                      ? 'border-brand-orange bg-white shadow-lg shadow-brand-orange/10' 
                      : 'border-transparent hover:border-brand-dark/10'
                  }`}
                  placeholder="Masukkan password"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-dark/30 hover:text-brand-dark/60 transition-colors"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="checkbox" 
                  className="w-4 h-4 rounded border-brand-dark/20 text-brand-orange focus:ring-brand-orange cursor-pointer" 
                />
                <span className="text-brand-dark/50">Ingat saya</span>
              </label>
              <button 
                type="button" 
                className="text-brand-orange hover:text-brand-orange/80 font-medium transition-colors"
                onClick={() => alert('Hubungi administrator untuk reset password.')}
              >
                Lupa password?
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 bg-brand-orange hover:bg-brand-orange/90 text-white font-semibold py-4 rounded-full shadow-lg shadow-brand-orange/20 transition-all hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 group"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white/20 border-t-white" />
                  <span>Memverifikasi...</span>
                </>
              ) : (
                <>
                  <span>Masuk ke Dashboard</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-brand-dark/5 text-center">
            <p className="text-xs text-brand-dark/30">
              🔒 Akses terbatas untuk administrator sekolah
            </p>
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-4px); }
          20%, 40%, 60%, 80% { transform: translateX(4px); }
        }
        .animate-shake {
          animation: shake 0.6s cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}