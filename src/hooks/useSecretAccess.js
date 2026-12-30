import { useState, useEffect, useCallback } from 'react';
import { isAdmin, onAuthStateChange, logoutAdmin } from '@/lib/admin-auth';

export const useSecretAccess = () => {
  const [clickCount, setClickCount] = useState(0);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [showMatrixLogin, setShowMatrixLogin] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminUser, setAdminUser] = useState(null);

  const REQUIRED_CLICKS = 5;
  const TIME_WINDOW = 3000; // 3 seconds

  const resetSequence = useCallback(() => {
    setClickCount(0);
    setIsTimerActive(false);
  }, []);

  const refreshAdminState = useCallback(async () => {
    const adminStatus = await isAdmin();
    setIsAdminAuthenticated(adminStatus);
    if (!adminStatus) {
      setAdminUser(null);
    }
    return adminStatus;
  }, []);

  const handleLogoClick = useCallback(() => {
    setClickCount(prev => {
      const newCount = prev + 1;

      if (newCount === 1) {
        setIsTimerActive(true);
        setTimeout(() => {
          setClickCount(0);
          setIsTimerActive(false);
        }, TIME_WINDOW);
      }

      if (newCount >= REQUIRED_CLICKS) {
        setShowMatrixLogin(true);
        resetSequence();
      }

      return newCount;
    });
  }, [resetSequence]);

  const handleLoginSuccess = useCallback(async () => {
    const adminStatus = await refreshAdminState();
    if (adminStatus) {
      setShowMatrixLogin(false);
    }
  }, [refreshAdminState]);

  const handleLogout = useCallback(async () => {
    setIsAdminAuthenticated(false);
    setAdminUser(null);
    setShowMatrixLogin(false);
    try {
      await logoutAdmin();
    } catch (error) {
      console.error('Admin logout failed:', error);
    }
  }, []);

  const handleCloseMatrix = useCallback(() => {
    setShowMatrixLogin(false);
    resetSequence();
  }, [resetSequence]);

  useEffect(() => {
    refreshAdminState();

    const { data: { subscription } } = onAuthStateChange(() => {
      refreshAdminState();
    });

    return () => {
      subscription?.unsubscribe();
    };
  }, [refreshAdminState]);

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'D') {
        e.preventDefault();
        if (!isAdminAuthenticated) {
          setShowMatrixLogin(true);
        }
      }

      if (e.ctrlKey && e.shiftKey && e.key === 'Escape') {
        e.preventDefault();
        handleLogout();
        setShowMatrixLogin(false);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isAdminAuthenticated, handleLogout]);

  useEffect(() => {
    if (import.meta.env.DEV && isTimerActive) {
      console.log(`Secret access progress: ${clickCount}/${REQUIRED_CLICKS} clicks`);
      if (clickCount >= REQUIRED_CLICKS) {
        console.log('Admin sign-in activated');
      }
    }
  }, [clickCount, isTimerActive]);

  return {
    clickCount,
    isTimerActive,
    showMatrixLogin,
    isAdminAuthenticated,
    adminUser,
    handleLogoClick,
    handleLoginSuccess,
    handleLogout,
    handleCloseMatrix,
    resetSequence,
    REQUIRED_CLICKS,
    TIME_WINDOW,
    progress: isTimerActive ? (clickCount / REQUIRED_CLICKS) * 100 : 0
  };
};
