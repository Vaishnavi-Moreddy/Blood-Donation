import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Droplet, Home, Search, Heart, LogOut, User, Building as HospitalIcon, Users, Package } from 'lucide-react';

export default function Layout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = () => {
    logout();
    navigate('/');
  };

  const getDashboardLinks = () => {
    if (!user) return [];

    const commonLinks = [
      { to: '/profile', icon: User, label: 'Profile' },
    ];

    if (user.role === 'donor') {
      return [
        { to: '/donor-dashboard', icon: Home, label: 'Dashboard' },
        ...commonLinks,
        { to: '/blood-request', icon: Heart, label: 'Blood Requests' },
        { to: '/donor-search', icon: Search, label: 'Find Donors' },
      ];
    } else if (user.role === 'hospital') {
      return [
        { to: '/hospital-dashboard', icon: Home, label: 'Dashboard' },
        ...commonLinks,
        { to: '/blood-request', icon: Heart, label: 'Requests' },
      ];
    } else if (user.role === 'admin') {
      return [
        { to: '/admin-dashboard', icon: Home, label: 'Dashboard' },
        ...commonLinks,
      ];
    }

    return commonLinks;
  };

  if (!user) {
    return <div>{children}</div>;
  }

  const links = getDashboardLinks();

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-8">
              <Link to="/" className="flex items-center gap-2">
                <img src="/logo.svg" alt="Blood Donation Platform" className="h-8 w-auto" />
              </Link>
              <div className="hidden md:flex items-center gap-6">
                {links.map((link) => {
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.to}
                      to={link.to}
                      className="flex items-center gap-2 text-gray-700 hover:text-red-600 transition"
                    >
                      <Icon className="w-4 h-4" />
                      {link.label}
                    </Link>
                  );
                })}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-sm text-right">
                <div className="font-medium text-gray-900">{user.name}</div>
                <div className="text-gray-500 capitalize">{user.role}</div>
              </div>
              <button
                onClick={handleSignOut}
                className="flex items-center gap-2 text-gray-700 hover:text-red-600 transition"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}
