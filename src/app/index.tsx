
import { Button, Platform, ScrollView, StyleSheet, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';




import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { WebBadge } from '@/components/web-badge';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';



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
            <ScrollView style={{width: '100%', height: 200}}>
            {addresses.map((item, index) => (
              <ThemedView
                key={index}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  width: '100%',
                  paddingVertical: 12,
                  borderBottomWidth: 1,
                  borderBottomColor: 'gray',
                }}
              >
                <ThemedText
                  style={{
                     width: '60%',
                     marginRight: 10,
                  }}
                >
                  {item}
                </ThemedText>

                <Button
                  title="Remove"
                  onPress={() => removeAddress(index)}
                  />
              </ThemedView>
            ))}
            </ScrollView>
          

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
