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

export default function SummarySetupScreen() {
  const router = useRouter();
  const {
    name,
    age,
    city,
    zodiacSign,
    zodiacDealbreaker,
    profileSummary,
  } = useSetupContext();

  const goToHome = () => {
    // This assumes the main app flow is in (tabs)/index
    router.replace('/(tabs)');
  };

  if (!profileSummary) return null;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.inner}>
        <Text style={styles.title}>Your Flags profile vibe ✨</Text>
        <Text style={styles.subtitle}>
          This is how Flags currently sees you.
        </Text>

        <View style={styles.summaryCard}>
          <Text style={styles.summarySectionTitle}>Basics</Text>
          <Text style={styles.summaryText}>Name: {name || '—'}</Text>
          <Text style={styles.summaryText}>Age: {age || '—'}</Text>
          <Text style={styles.summaryText}>City: {city || '—'}</Text>
          {zodiacSign && (
            <Text style={styles.summaryText}>Sign: {zodiacSign}</Text>
          )}
          {zodiacDealbreaker && (
            <Text style={styles.summaryText}>
              Dealbreaker sign: {zodiacDealbreaker}
            </Text>
          )}
        </View>

        <ScrollView
          style={{ marginTop: 8 }}
          contentContainerStyle={{ paddingBottom: 24 }}
        >
          <View style={styles.summaryCard}>
            <Text style={styles.summarySectionTitle}>🚫 Dealbreakers</Text>
            {profileSummary.dealLabels.length === 0 ? (
              <Text style={styles.summaryText}>No dealbreakers selected.</Text>
            ) : (
              profileSummary.dealLabels.map(label => (
                <Text key={label} style={styles.summaryBullet}>
                  • {label}
                </Text>
              ))
            )}
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.summarySectionTitle}>😅 Liveable reds</Text>
            {profileSummary.liveLabels.length === 0 ? (
              <Text style={styles.summaryText}>No liveable reds selected.</Text>
            ) : (
              profileSummary.liveLabels.map(label => (
                <Text key={label} style={styles.summaryBullet}>
                  • {label}
                </Text>
              ))
            )}
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.summarySectionTitle}>
              💚 Must-have green flags
            </Text>
            {profileSummary.greenLabels.length === 0 ? (
              <Text style={styles.summaryText}>No green flags selected.</Text>
            ) : (
              profileSummary.greenLabels.map(label => (
                <Text key={label} style={styles.summaryBullet}>
                  • {label}
                </Text>
              ))
            )}
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.summarySectionTitle}>Your vibe</Text>
            <Text style={[styles.summaryText, { fontWeight: '700' }]}>
              {profileSummary.styleLabel}
            </Text>
            <Text style={[styles.summaryText, { marginTop: 4 }]}>
              {profileSummary.styleDescription}
            </Text>
          </View>
        </ScrollView>

        <TouchableOpacity style={styles.primaryButton} onPress={goToHome}>
          <Text style={styles.primaryButtonText}>Go to Flags home 🏠</Text>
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
    paddingBottom: 24,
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
  summaryCard: {
    backgroundColor: '#111827',
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#4C1D95',
  },
  summarySectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#F9FAFB',
    marginBottom: 6,
  },
  summaryText: {
    fontSize: 14,
    color: '#E5E7EB',
  },
  summaryBullet: {
    fontSize: 14,
    color: '#E5E7EB',
    marginBottom: 2,
  },
  primaryButton: {
    backgroundColor: '#7C3AED',
    paddingVertical: 14,
    borderRadius: 999,
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 16,
  },
  primaryButtonText: {
    color: 'white',
    fontSize: 17,
    fontWeight: '600',
  },
});
