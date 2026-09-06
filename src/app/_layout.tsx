import Head from 'expo-router/head';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { FinanceProvider } from '@/context/finance-context';
import { palette } from '@/constants/finance-theme';

export default function RootLayout() {
  return (
    <FinanceProvider>
      <Head><title>PocketWise · Personal finance workspace</title></Head>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: palette.background } }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="add-transaction" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
      </Stack>
    </FinanceProvider>
  );
}
