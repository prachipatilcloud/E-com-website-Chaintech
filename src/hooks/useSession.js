import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from './useAuth';
import { getSession } from '../utils/localStorage';
import toast from 'react-hot-toast';

const useSession = () => {
  const [timeLeft, setTimeLeft] = useState('');
  const { logout } = useAuth();
  const navigate = useNavigate();
  const intervalRef = useRef(null);

  useEffect(() => {
    const calculateTime = () => {
      const session = getSession();
      if (!session || !session.sessionExpiry) {
        setTimeLeft('00:00');
        return false;
      }

      const remaining = session.sessionExpiry - Date.now();
      if (remaining <= 0) {
        setTimeLeft('00:00');
        return false;
      }

      const minutes = Math.floor(remaining / 60000);
      const seconds = Math.floor((remaining % 60000) / 1000);
      setTimeLeft(
        `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
      );
      return true;
    };

    // Initial calculation
    if (!calculateTime()) {
      logout(navigate);
      toast.error('Session expired. Please login again.');
      return;
    }

    intervalRef.current = setInterval(() => {
      if (!calculateTime()) {
        clearInterval(intervalRef.current);
        logout(navigate);
        toast.error('Session expired. Please login again.');
      }
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [logout, navigate]);

  return timeLeft;
};

export default useSession;
