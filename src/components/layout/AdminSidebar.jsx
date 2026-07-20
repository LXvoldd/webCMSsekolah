import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Newspaper, Users, LogOut } from 'lucide-react';
import { logoutAdmin } from '../../services/authService';

export default function AdminSidebar() {
  const navigate = useNavigate();

  const menuItems = [
    { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/ppdb', label: 'Kelola PPDB', icon: Users },
    { href: '/admin/berita', label: 'Kelola Berita', icon: Newspaper },
  ];

  const handleLogout = async () => {
    try {
      await logoutAdmin();
      navigate('/admin/login');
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