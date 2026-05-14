import { Redirect } from 'expo-router';

import { useApp } from '@/contexts/AppContext';

export default function Index() {
  const { isOnboarded, isAuthenticated } = useApp();

  if (!isOnboarded) return <Redirect href="/onboarding" />;
  if (!isAuthenticated) return <Redirect href="/auth" />;
  return <Redirect href="/(tabs)" />;
}
