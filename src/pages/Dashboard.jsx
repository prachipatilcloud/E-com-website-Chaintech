import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import StatCard from '../components/StatCard';
import NavCard from '../components/NavCard';
import useAuth from '../hooks/useAuth';
import useCart from '../hooks/useCart';
import useSession from '../hooks/useSession';

const Dashboard = () => {
  const { user } = useAuth();
  const { totalItems } = useCart();
  const timeLeft = useSession();
  const navigate = useNavigate();
  const [productCount, setProductCount] = useState(0);

  useEffect(() => {
    fetch('https://dummyjson.com/products?limit=0')
      .then((res) => res.json())
      .then((data) => setProductCount(data.total || 0))
      .catch(() => setProductCount(0));
  }, []);

  return (
    <div className="min-h-screen bg-page-bg">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Welcome Banner */}
        <div className="bg-dark-navy rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-poppins font-bold text-2xl sm:text-[26px] text-white">
              Welcome back, {user?.name || 'User'}!
            </h1>
            <p className="font-inter text-[#94A3B8] text-sm mt-1">
              Discover your next favourite find
            </p>
          </div>
          <button
            onClick={() => navigate('/products')}
            className="bg-emerald text-white font-inter font-semibold px-6 py-2.5 rounded-lg hover:bg-emerald/90 active:scale-[0.98] transition-all duration-200 whitespace-nowrap"
          >
            Browse Products
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatCard
            icon="🛍️"
            label="Products Available"
            value={productCount}
            color="emerald"
          />
          <StatCard
            icon="🛒"
            label="Items in Cart"
            value={totalItems}
            color="blue"
          />
          <StatCard
            icon="⏱️"
            label="Session Time"
            value={timeLeft || '05:00'}
            color="purple"
          />
        </div>

        {/* Quick Navigation */}
        <div>
          <h2 className="font-poppins font-semibold text-lg text-navy mb-4">
            Quick Navigation
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <NavCard
              icon="🛍️"
              title="Browse Products"
              subtitle="Explore our latest collection"
              color="emerald"
              onClick={() => navigate('/products')}
            />
            <NavCard
              icon="🛒"
              title="View Cart"
              subtitle="Manage your selected items"
              color="blue"
              onClick={() => navigate('/cart')}
            />
            <NavCard
              icon="👤"
              title="My Profile"
              subtitle="Update your personal info"
              color="purple"
              onClick={() => navigate('/profile')}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
