import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { href: '/', label: 'Beranda' },
    { href: '/berita', label: 'Berita' },
    { href: '/agenda', label: 'Agenda' },
    { href: '/fasilitas', label: 'Fasilitas' },
    { href: '/ekstrakurikuler', label: 'Ekskul' },
    { href: '/galeri', label: 'Galeri' },
    { href: '/ppdb-daftar', label: 'PPDB' },
    { href: '/kontak', label: 'Kontak' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass-nav py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center h-12">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold tracking-tight">
            <span className={scrolled ? 'text-brand-dark' : 'text-white'}>SekolahKu</span>
            <span className="text-brand-orange">.</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.href;
              const textColor = scrolled 
                ? (isActive ? 'text-brand-orange' : 'text-brand-dark/70 hover:text-brand-dark') 
                : (isActive ? 'text-brand-orange' : 'text-white/70 hover:text-white');
                
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`text-sm font-medium transition-colors duration-300 ${textColor}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Call to Action Button */}
          <div className="hidden lg:block">
            <Link 
              to="/ppdb-daftar"
              className="bg-brand-orange text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-transform duration-300 hover:scale-105 inline-block"
            >
              Daftar Sekarang
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 -mr-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <X size={24} className={scrolled ? 'text-brand-dark' : 'text-white'} />
            ) : (
              <Menu size={24} className={scrolled ? 'text-brand-dark' : 'text-white'} />
            )}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <div className={`lg:hidden transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-96 mt-4 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="glass-nav rounded-2xl p-4 flex flex-col space-y-2 border border-black/5 shadow-xl">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="px-4 py-3 rounded-xl text-brand-dark/80 hover:text-brand-dark hover:bg-black/5 font-medium transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link 
              to="/ppdb-daftar"
              className="px-4 py-3 mt-2 rounded-xl bg-brand-orange text-white text-center font-semibold transition-transform active:scale-95"
              onClick={() => setIsOpen(false)}
            >
              Daftar Sekarang
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}