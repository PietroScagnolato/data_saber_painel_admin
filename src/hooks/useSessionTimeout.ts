import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const IDLE_TIMEOUT = 30 * 60 * 1000; // 30 minutos
const WARNING_TIME = 5 * 60 * 1000; // Aviso 5 minutos antes

export function useSessionTimeout() {
  const navigate = useNavigate();
  const [showWarning, setShowWarning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);

  const logout = useCallback(() => {
    localStorage.removeItem('auth-token');
    toast.error('Sessão expirada por inatividade');
    navigate('/login');
  }, [navigate]);

  const resetTimer = useCallback(() => {
    setShowWarning(false);
    setTimeLeft(0);
  }, []);

  useEffect(() => {
    let idleTimer: ReturnType<typeof setTimeout>;
    let warningTimer: ReturnType<typeof setTimeout>;
    let countdownInterval: ReturnType<typeof setInterval>;

    const startTimers = () => {
      clearTimers();

      // Timer para mostrar aviso
      warningTimer = setTimeout(() => {
        setShowWarning(true);
        setTimeLeft(WARNING_TIME);

        // Countdown
        countdownInterval = setInterval(() => {
          setTimeLeft((prev) => {
            if (prev <= 1000) {
              clearInterval(countdownInterval);
              return 0;
            }
            return prev - 1000;
          });
        }, 1000);
      }, IDLE_TIMEOUT - WARNING_TIME);

      // Timer para logout
      idleTimer = setTimeout(() => {
        logout();
      }, IDLE_TIMEOUT);
    };

    const clearTimers = () => {
      clearTimeout(idleTimer);
      clearTimeout(warningTimer);
      clearInterval(countdownInterval);
    };

    const handleActivity = () => {
      if (showWarning) {
        resetTimer();
      }
      startTimers();
    };

    // Eventos que resetam o timer
    const events = ['mousedown', 'keydown', 'scroll', 'touchstart'];
    events.forEach((event) => {
      document.addEventListener(event, handleActivity);
    });

    startTimers();

    return () => {
      clearTimers();
      events.forEach((event) => {
        document.removeEventListener(event, handleActivity);
      });
    };
  }, [logout, showWarning, resetTimer]);

  const extendSession = () => {
    resetTimer();
    toast.success('Sessão estendida!');
  };

  return {
    showWarning,
    timeLeft: Math.ceil(timeLeft / 1000),
    extendSession,
    logout,
  };
}
