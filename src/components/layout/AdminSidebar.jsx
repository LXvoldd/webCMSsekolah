import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Newspaper, Users, CalendarDays, Building2, Trophy, Image as ImageIcon, MessageCircle, LogOut } from 'lucide-react';
import { logoutAdmin } from '../../services/authService';

export default function AdminSidebar() {
  const navigate = useNavigate();

  const menuItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/ppdb', label: 'Kelola PPDB', icon: Users },
    { href: '/berita', label: 'Kelola Berita', icon: Newspaper },
    { href: '/agenda', label: 'Kelola Agenda', icon: CalendarDays },
    { href: '/fasilitas', label: 'Kelola Fasilitas', icon: Building2 },
    { href: '/ekskul', label: 'Kelola Ekskul', icon: Trophy },
    { href: '/galeri', label: 'Kelola Galeri', icon: ImageIcon },
    { href: '/pesan', label: 'Pesan Masuk', icon: MessageCircle },
  ];

  const handleLogout = async () => {
    try {
      await logoutAdmin();
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <div className="w-64 bg-gray-900 text-white min-h-screen">
      <div className="p-6">
        <h2 className="text-xl font-bold">Admin Panel</h2>
      </div>
      <nav className="mt-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          
          return (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                `flex items-center gap-3 px-6 py-3 text-sm transition-colors ${
                  isActive 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-300 hover:bg-gray-800'
                }`
              }
            >
              <Icon size={18} />
              {item.label}
            </NavLink>
          );
        })}
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-6 py-3 text-sm text-gray-300 hover:bg-gray-800 w-full mt-4"
        >
          <LogOut size={18} />
          Logout
        </button>
      </nav>
    </div>
  );
}