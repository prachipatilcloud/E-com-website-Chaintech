import { useState } from 'react';
import Navbar from '../components/Navbar';
import useAuth from '../hooks/useAuth';

const Profile = () => {
  const { user, updateProfile } = useAuth();

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});

  const getInitials = (n) => {
    if (!n) return 'U';
    return n
      .split(' ')
      .map((w) => w[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const validate = () => {
    const errs = {};
    if (!name.trim()) errs.name = 'Name is required';
    if (!email.trim()) {
      errs.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = 'Invalid email format';
    }
    if (newPassword && newPassword.length < 6) {
      errs.newPassword = 'Password must be at least 6 characters';
    }
    if (newPassword && newPassword !== confirmPassword) {
      errs.confirmPassword = 'Passwords do not match';
    }
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const updatedUser = {
      name,
      email,
      ...(newPassword ? { password: newPassword } : {}),
    };
    updateProfile(updatedUser);
    setNewPassword('');
    setConfirmPassword('');
  };

  const EyeToggle = ({ show, onToggle }) => (
    <button
      type="button"
      onClick={onToggle}
      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
    >
      {show ? (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )}
    </button>
  );

  return (
    <div className="min-h-screen bg-page-bg">
      <Navbar />

      <main className="max-w-[600px] mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Profile Card */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col items-center">
          <div className="w-20 h-20 bg-emerald rounded-full flex items-center justify-center mb-4">
            <span className="text-white font-poppins font-bold text-[32px]">
              {getInitials(user?.name)}
            </span>
          </div>
          <h2 className="font-poppins font-bold text-xl text-navy">
            {user?.name || 'User'}
          </h2>
          <p className="font-inter text-sm text-gray-400 mt-1">
            {user?.email || ''}
          </p>
        </div>

        {/* Edit Profile Form */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="font-poppins font-bold text-lg text-navy mb-5">
            Edit Profile
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <div>
              <label className="block font-inter text-sm text-gray-500 mb-1.5">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`w-full h-11 px-4 rounded-lg border ${errors.name ? 'border-red-400' : 'border-gray-300'} font-inter text-sm focus:outline-none focus:ring-2 focus:ring-emerald/30 focus:border-emerald transition-all`}
              />
              {errors.name && <p className="text-red-500 text-xs mt-1 font-inter">{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="block font-inter text-sm text-gray-500 mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full h-11 px-4 rounded-lg border ${errors.email ? 'border-red-400' : 'border-gray-300'} font-inter text-sm focus:outline-none focus:ring-2 focus:ring-emerald/30 focus:border-emerald transition-all`}
              />
              {errors.email && <p className="text-red-500 text-xs mt-1 font-inter">{errors.email}</p>}
            </div>

            {/* New Password */}
            <div>
              <label className="block font-inter text-sm text-gray-500 mb-1.5">New Password</label>
              <div className="relative">
                <input
                  type={showNew ? 'text' : 'password'}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Leave blank to keep current"
                  className={`w-full h-11 px-4 pr-10 rounded-lg border ${errors.newPassword ? 'border-red-400' : 'border-gray-300'} font-inter text-sm focus:outline-none focus:ring-2 focus:ring-emerald/30 focus:border-emerald transition-all`}
                />
                <EyeToggle show={showNew} onToggle={() => setShowNew(!showNew)} />
              </div>
              {errors.newPassword && <p className="text-red-500 text-xs mt-1 font-inter">{errors.newPassword}</p>}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block font-inter text-sm text-gray-500 mb-1.5">Confirm Password</label>
              <div className="relative">
                <input
                  type={showConfirm ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  className={`w-full h-11 px-4 pr-10 rounded-lg border ${errors.confirmPassword ? 'border-red-400' : 'border-gray-300'} font-inter text-sm focus:outline-none focus:ring-2 focus:ring-emerald/30 focus:border-emerald transition-all`}
                />
                <EyeToggle show={showConfirm} onToggle={() => setShowConfirm(!showConfirm)} />
              </div>
              {errors.confirmPassword && <p className="text-red-500 text-xs mt-1 font-inter">{errors.confirmPassword}</p>}
            </div>

            <button
              type="submit"
              className="w-full h-11 bg-emerald text-white font-inter font-semibold rounded-lg hover:bg-emerald/90 active:scale-[0.98] transition-all duration-200 mt-2"
            >
              Save Changes
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Profile;
