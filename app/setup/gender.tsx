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
import { useSetupContext } from '../../context/SetupContext';

export default function GenderSetupScreen() {
  const router = useRouter();
  const { genderPreference, setGenderPreference } = useSetupContext();

  const handleGenderContinue = () => {
    if (!genderPreference) {
      alert('Please choose who you want to see.');
      return;
    }
    router.push('/setup/zodiac');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.inner}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Who do you want to see? ⚧️</Text>
        <Text style={styles.subtitle}>
          This only affects what shows up in your Flags feed.
        </Text>

        <View style={{ marginTop: 16, gap: 10 }}>
          <TouchableOpacity
            style={[
              styles.genderButton,
              genderPreference === 'women' && styles.genderButtonSelected,
            ]}
            onPress={() => setGenderPreference('women')}
          >
            <Text
              style={[
                styles.genderButtonText,
                genderPreference === 'women' && styles.genderButtonTextSelected,
              ]}
            >
              Women 💃
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.genderButton,
              genderPreference === 'men' && styles.genderButtonSelected,
            ]}
            onPress={() => setGenderPreference('men')}
          >
            <Text
              style={[
                styles.genderButtonText,
                genderPreference === 'men' && styles.genderButtonTextSelected,
              ]}
            >
              Men 🕺
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.genderButton,
              genderPreference === 'everyone' &&
                styles.genderButtonSelected,
            ]}
            onPress={() => setGenderPreference('everyone')}
          >
            <Text
              style={[
                styles.genderButtonText,
                genderPreference === 'everyone' &&
                  styles.genderButtonTextSelected,
              ]}
            >
              Everyone 🌈
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={handleGenderContinue}
        >
          <Text style={styles.primaryButtonText}>
            Continue to zodiac ♈️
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
    marginTop: 24,
  },
  primaryButtonText: {
    color: 'white',
    fontSize: 17,
    fontWeight: '600',
  },
});
