import { PropsWithChildren } from 'react';
import { Text, ScrollView, StyleProp, StyleSheet, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {useFinance} from '@/context/finance-context';
import { palette } from '@/constants/finance-theme';

export function Screen({ children, contentStyle }: PropsWithChildren<{ contentStyle?: StyleProp<ViewStyle> }>) {
  const {storageError,hydrated}=useFinance();
  if(!hydrated)return <SafeAreaView><Text>Loading your workspace…</Text></SafeAreaView>;
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={[styles.content, contentStyle]} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <Text style={{fontSize:14,color:palette.muted,marginBottom:12}}>Portfolio demo · manual records · saved on this device</Text>
        {!!storageError&&<Text style={{color:palette.red,marginBottom:12}}>{storageError}</Text>}
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export function StaticScreen({ children }: PropsWithChildren) {
  return <SafeAreaView style={styles.safe} edges={['top']}>{children}</SafeAreaView>;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.background },
  content: { width:'100%', maxWidth:800, alignSelf:'center', paddingHorizontal: 20, paddingTop: 12, paddingBottom: 120 },
});
