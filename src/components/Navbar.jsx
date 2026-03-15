import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import useCart from '../hooks/useCart';
import useSession from '../hooks/useSession';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { logout } = useAuth();
  const { totalItems } = useCart();
  const timeLeft = useSession();
  const location = useLocation();
  const navigate = useNavigate();

  const links = [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/products', label: 'Products' },
    { to: '/cart', label: 'Cart' },
    { to: '/profile', label: 'Profile' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-navy w-full sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between h-[60px]">
        {/* Left: Logo */}
        <Link to="/dashboard" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald rounded-md flex items-center justify-center">
            <span className="text-white font-poppins font-bold text-lg">S</span>
          </div>
          <span className="text-white font-poppins font-bold text-xl">ShopDash</span>
        </Link>

        {/* Center: Nav Links (desktop) */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`font-inter text-sm transition-colors duration-200 relative ${
                isActive(link.to)
                  ? 'text-white font-medium'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {link.label}
              {link.label === 'Cart' && totalItems > 0 && (
                <span className="absolute -top-2 -right-5 bg-emerald text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-semibold">
                  {totalItems}
                </span>
              )}
            </Link>
          ))}
        </div>

        {/* Right: Timer + Logout (desktop) */}
        <div className="hidden md:flex items-center gap-3">
          <div className="bg-dark-navy px-3 py-1.5 rounded-full flex items-center gap-1.5">
            <span className="text-emerald text-sm">⏱</span>
            <span className="text-emerald font-inter font-medium text-sm">{timeLeft}</span>
          </div>
          <button
            onClick={() => logout(navigate)}
            className="border border-emerald text-emerald px-4 py-1.5 rounded-lg font-inter text-sm font-medium hover:bg-emerald hover:text-white transition-all duration-200"
          >
            Logout
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white text-2xl focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-navy border-t border-gray-700 px-6 pb-4">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className={`block py-3 font-inter text-sm border-b border-gray-700/50 ${
                isActive(link.to)
                  ? 'text-white font-medium'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {link.label}
              {link.label === 'Cart' && totalItems > 0 && (
                <span className="ml-2 bg-emerald text-white text-xs px-2 py-0.5 rounded-full">
                  {totalItems}
                </span>
              )}
            </Link>
          ))}
          <div className="flex items-center gap-3 mt-4">
            <div className="bg-dark-navy px-3 py-1.5 rounded-full flex items-center gap-1.5">
              <span className="text-emerald text-sm">⏱</span>
              <span className="text-emerald font-inter font-medium text-sm">{timeLeft}</span>
            </div>
            <button
              onClick={() => {
                setMenuOpen(false);
                logout(navigate);
              }}
              className="border border-emerald text-emerald px-4 py-1.5 rounded-lg font-inter text-sm font-medium hover:bg-emerald hover:text-white transition-all duration-200"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
