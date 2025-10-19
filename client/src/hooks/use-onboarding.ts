import { useState, useEffect } from 'react';
import { useAuth } from './use-auth';

export function useOnboarding() {
  const { user } = useAuth();
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);

  // Create user-specific storage key
  const getStorageKey = () => {
    return user ? `asthmalearn_onboarding_completed_${user.id}` : 'asthmalearn_onboarding_completed';
  };

  useEffect(() => {
    if (user) {
      const storageKey = getStorageKey();
      const completed = localStorage.getItem(storageKey);
      const isCompleted = completed === 'true';
      setHasCompletedOnboarding(isCompleted);
      
      // Show onboarding for new users who haven't completed it
      if (!isCompleted) {
        // Add a small delay to ensure the page is fully loaded
        setTimeout(() => {
          setIsOnboardingOpen(true);
        }, 2000);
      }
    } else {
      // Reset state when user logs out
      setIsOnboardingOpen(false);
      setHasCompletedOnboarding(false);
    }
  }, [user]);

  const startOnboarding = () => {
    setIsOnboardingOpen(true);
  };

  const completeOnboarding = () => {
    if (user) {
      const storageKey = getStorageKey();
      localStorage.setItem(storageKey, 'true');
      setHasCompletedOnboarding(true);
      setIsOnboardingOpen(false);
    }
  };

  const closeOnboarding = () => {
    setIsOnboardingOpen(false);
  };

  const resetOnboarding = () => {
    if (user) {
      const storageKey = getStorageKey();
      localStorage.removeItem(storageKey);
      setHasCompletedOnboarding(false);
    }
  };

  return {
    isOnboardingOpen,
    hasCompletedOnboarding,
    startOnboarding,
    completeOnboarding,
    closeOnboarding,
    resetOnboarding
  };
}