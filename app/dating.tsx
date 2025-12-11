import React from 'react';
import {
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSetupContext } from '../context/SetupContext';

export default function DatingModeScreen() {
  const router = useRouter();
  const {
    datingProfile,
    setIsDating,
    setDatingProfile,
    setChatProfile
  } = useSetupContext();

  const endDating = () => {
    setIsDating(false);
    setDatingProfile(null);
    router.replace('/(tabs)');
  };

  const tryStartChat = () => {
      if (datingProfile) {
          setChatProfile(datingProfile);
          router.push(`/chat/${datingProfile.id}`);
      }
  };

  if (!datingProfile) {
       router.replace('/(tabs)');
       return null;
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.inner}>
        <Text style={styles.title}>You’re officially dating ❤️</Text>
        <Text style={styles.subtitle}>
          You told Flags you’re dating {datingProfile.name}. From here, we
          mostly get out of the way and let your story happen offline.
        </Text>

        <View style={styles.summaryCard}>
          <Text style={styles.summarySectionTitle}>Your match</Text>
          <Text style={styles.summaryText}>
            {datingProfile.name}, {datingProfile.age} – {datingProfile.city}
          </Text>
          <Text style={[styles.summaryText, { marginTop: 4 }]}>
            {datingProfile.greenHeadline}
          </Text>
        </View>

        <Text style={[styles.footerText, { marginTop: 8 }]}>
          In a future version, Flags could send you small check-ins like “hope
          your date went well 💫” instead of more profiles.
        </Text>

        <TouchableOpacity style={styles.primaryButton} onPress={() => router.push('/(tabs)')}>
          <Text style={styles.primaryButtonText}>Go to Flags home 🏠</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.primaryButton, {marginTop: 10, backgroundColor: '#4B5563'}]} onPress={tryStartChat}>
          <Text style={styles.primaryButtonText}>Back to Chat</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.primaryButton, { backgroundColor: '#4B5563', marginTop: 10 }]}
          onPress={endDating}
        >
          <Text style={styles.primaryButtonText}>
            I’m back on Flags (debug)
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
  footerText: {
    marginTop: 12,
    fontSize: 13,
    color: '#9CA3AF',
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
