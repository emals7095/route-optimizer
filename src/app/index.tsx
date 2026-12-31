import * as Device from 'expo-device';
import { Button, Platform, StyleSheet, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';



import { HintRow } from '@/components/hint-row';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { WebBadge } from '@/components/web-badge';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

function getDevMenuHint() {
  if (Platform.OS === 'web') {
    return <ThemedText type="small">use browser devtools</ThemedText>;
  }
  if (Device.isDevice) {
    return (
      <ThemedText type="small">
        shake device or press <ThemedText type="code">m</ThemedText> in terminal
      </ThemedText>
    );
  }
  const shortcut = Platform.OS === 'android' ? 'cmd+m (or ctrl+m)' : 'cmd+d';
  return (
    <ThemedText type="small">
      press <ThemedText type="code">{shortcut}</ThemedText>
    </ThemedText>
  );
}

export default function HomeScreen() {
  const [address, setAddress] = useState('');
  const [addresses, setAddresses] = useState<string[]>([]);
  const removeAddress = (indexToRemove: number) => {
    setAddresses(
      addresses.filter((item, index) => index !== indexToRemove)
    )
  }
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedView style={styles.heroSection}>
          
          <ThemedText type="title" style={styles.title}>
            Route Optimizer
          </ThemedText>
          <TextInput
            placeholder="Enter delivery address"
            placeholderTextColor="gray"
            value={address}
            onChangeText={setAddress}
            style={{
              borderWidth: 1,
              borderColor: 'gray',
              borderRadius: 8,
              padding: 12,
              width: '100%',
              color: 'white',
            
            }}
            />
            <Button
              title="Add Address"
              onPress={() => {
                if (address.trim() === ''){
                  return;
                }
                setAddresses([...addresses, address]);
                setAddress('');
              }}
            />
            <ThemedText>
              Current address: {address}
            </ThemedText>
            {addresses.map((item, index) => (
              <ThemedView
                key={index}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  width: '100%'
                }}
              >
                <ThemedText style={{ flex: 1 }}>
                  {item}
                </ThemedText>

                <Button
                  title="Remove"
                  onPress={() => removeAddress(index)}
                  />
              </ThemedView>
            ))}
          

          <ThemedText>
            Addresses added: {addresses.length}
          </ThemedText>
        </ThemedView>

        



        {Platform.OS === 'web' && <WebBadge />}
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  heroSection: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
  },
  title: {
    textAlign: 'center',
  },
  code: {
    textTransform: 'uppercase',
  },
  stepContainer: {
    gap: Spacing.three,
    alignSelf: 'stretch',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: Spacing.four,
  },
});
