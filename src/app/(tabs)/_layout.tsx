import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { Platform } from 'react-native';
import { palette } from '@/constants/finance-theme';

const tabIcons: Record<string, keyof typeof Ionicons.glyphMap> = {
  index: 'grid-outline', transactions: 'swap-horizontal-outline', budgets: 'pie-chart-outline', goals: 'flag-outline', more: 'ellipsis-horizontal',
};

export default function TabLayout() {
  return (
    <Tabs screenOptions={({ route }) => ({
      headerShown: false,
      tabBarActiveTintColor: palette.green,
      tabBarInactiveTintColor: '#65736B',
      tabBarLabelStyle: { fontSize: 14, fontWeight: '700', marginTop: 2 },
      tabBarStyle: { height: Platform.OS === 'ios' ? 88 : 72, paddingTop: 8, paddingBottom: Platform.OS === 'ios' ? 24 : 10, borderTopWidth: 0, backgroundColor: palette.surface, elevation: 16, shadowColor: '#0C1C14', shadowOpacity: 0.08, shadowRadius: 18 },
      tabBarIcon: ({ color, size, focused }) => <Ionicons name={(focused && route.name === 'index' ? 'grid' : tabIcons[route.name]) || 'ellipse-outline'} size={focused ? size + 1 : size} color={color} />,
    })}>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="transactions" options={{ title: 'Activity' }} />
      <Tabs.Screen name="budgets" options={{ title: 'Budgets' }} />
      <Tabs.Screen name="goals" options={{ title: 'Goals' }} />
      <Tabs.Screen name="more" options={{ title: 'More' }} />
    </Tabs>
  );
}
