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

export default function MyProfileScreen() {
  const router = useRouter();
  const {
    name,
    age,
    city,
    zodiacSign,
    zodiacDealbreaker,
    profileSummary,
    genderPreference,
  } = useSetupContext();

  // If no summary, redirect or show placeholder
  if (!profileSummary) {
      return (
        <SafeAreaView style={styles.container}>
            <View style={styles.inner}>
                <Text style={styles.title}>Profile Not Ready</Text>
                <Text style={styles.subtitle}>Complete the setup to see your profile.</Text>
            </View>
        </SafeAreaView>
      )
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.inner}>

        <Text style={styles.title}>Your profile on Flags 👤</Text>
        <Text style={styles.subtitle}>
          This is how we currently “understand” your values.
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
              You never want to date: {zodiacDealbreaker}
            </Text>
          )}
          <Text style={styles.summaryText}>
            Preference:{' '}
            {genderPreference === 'women'
              ? 'Women'
              : genderPreference === 'men'
              ? 'Men'
              : genderPreference === 'everyone'
              ? 'Everyone'
              : 'Not set'}
          </Text>
        </View>

        <ScrollView
          style={{ marginTop: 8 }}
          contentContainerStyle={{ paddingBottom: 24 }}
        >
          <View style={styles.summaryCard}>
            <Text style={styles.summarySectionTitle}>Your vibe</Text>
            <Text style={[styles.summaryText, { fontWeight: '700' }]}>
              {profileSummary.styleLabel}
            </Text>
            <Text style={[styles.summaryText, { marginTop: 4 }]}>
              {profileSummary.styleDescription}
            </Text>
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.summarySectionTitle}>🚫 Dealbreakers</Text>
            {profileSummary.dealLabels.length === 0 ? (
              <Text style={styles.summaryText}>None selected.</Text>
            ) : (
              profileSummary.dealLabels.map(label => (
                <Text key={label} style={styles.summaryBullet}>
                  • {label}
                </Text>
              ))
            )}
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.summarySectionTitle}>
              😅 Reds you can live with
            </Text>
            {profileSummary.liveLabels.length === 0 ? (
              <Text style={styles.summaryText}>None selected.</Text>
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
              <Text style={styles.summaryText}>None selected.</Text>
            ) : (
              profileSummary.greenLabels.map(label => (
                <Text key={label} style={styles.summaryBullet}>
                  • {label}
                </Text>
              ))
            )}
          </View>
        </ScrollView>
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
});
