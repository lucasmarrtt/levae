import { Redirect } from 'expo-router';
import { useApp } from '@/store/app';

export default function Index() {
  const signedIn = useApp((s) => s.signedIn);

  return <Redirect href={signedIn ? '/(tabs)' : '/splash'} />;
}