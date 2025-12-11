import React from 'react';
import {
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSetupContext } from '../../context/SetupContext';
import { ALL_ZODIAC_SIGNS, ZodiacSign } from '../../constants/flags-data';

export default function ZodiacSetupScreen() {
  const router = useRouter();
  const { zodiacDealbreaker, setZodiacDealbreaker } = useSetupContext();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.inner}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Any zodiac dealbreaker? 🔮</Text>
        <Text style={styles.subtitle}>
          Optional: choose one sign you never want to date. We’ll quietly hide
          them from your feed.
        </Text>

        <ScrollView
          style={{ marginTop: 12 }}
          contentContainerStyle={{ paddingBottom: 24 }}
        >
          <View style={{ gap: 8 }}>
            {ALL_ZODIAC_SIGNS.map(sign => {
              const selected = zodiacDealbreaker === sign;
              return (
                <TouchableOpacity
                  key={sign}
                  style={[
                    styles.genderButton,
                    selected && styles.genderButtonSelected,
                  ]}
                  onPress={() => {
                    if (zodiacDealbreaker === sign) {
                      setZodiacDealbreaker(null);
                    } else {
                      setZodiacDealbreaker(sign);
                    }
                  }}
                >
                  <Text
                    style={[
                      styles.genderButtonText,
                      selected && styles.genderButtonTextSelected,
                    ]}
                  >
                    {selected ? `🚫 ${sign} (dealbreaker)` : sign}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <TouchableOpacity
            style={[styles.genderButton, { marginTop: 12 }]}
            onPress={() => setZodiacDealbreaker(null)}
          >
            <Text style={styles.genderButtonText}>
              I’m open to all signs ✨
            </Text>
          </TouchableOpacity>
        </ScrollView>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => router.push('/setup/red-flags')}
        >
          <Text style={styles.primaryButtonText}>
            Continue to red flags 🚩
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#18122B',
  },
  inner: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  backButton: {
    paddingVertical: 16,
    marginBottom: 8,
  },
  backText: {
    color: '#C4B5FD',
    fontSize: 16,
    fontWeight: '500',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#F9FAFB',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#E5E7EB',
    marginBottom: 24,
  },
  genderButton: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#4C1D95',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#111827',
  },
  genderButtonSelected: {
    backgroundColor: '#7C3AED',
    borderColor: '#C4B5FD',
  },
  genderButtonText: {
    fontSize: 15,
    color: '#E5E7EB',
    textAlign: 'center',
  },
  genderButtonTextSelected: {
    fontWeight: '700',
    color: '#F9FAFB',
  },
  primaryButton: {
    backgroundColor: '#7C3AED',
    paddingVertical: 14,
    borderRadius: 999,
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 12,
  },
  primaryButtonText: {
    color: 'white',
    fontSize: 17,
    fontWeight: '600',
  },
});
