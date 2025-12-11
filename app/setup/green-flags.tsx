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
import { GREEN_FLAGS } from '../../constants/flags-data';

export default function GreenFlagsSetupScreen() {
  const router = useRouter();
  const { greenSelected, setGreenSelected } = useSetupContext();

  const isGreenSelected = (id: number) => greenSelected.includes(id);

  const toggleGreenFlag = (id: number) => {
    if (isGreenSelected(id)) {
      setGreenSelected(prev => prev.filter(g => g !== id));
      return;
    }
    setGreenSelected(prev => {
      if (prev.length >= 2) {
        alert('You can choose exactly 2 must-have green flags.');
        return prev;
      }
      return [...prev, id];
    });
  };

  const canContinueFromGreenFlags = greenSelected.length === 2;

  const handleGreenFlagsContinue = () => {
    if (!canContinueFromGreenFlags) {
      alert('Choose exactly 2 must-have green flags.');
      return;
    }
    router.push('/setup/scenario');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.inner}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Your Green Flags 💚</Text>
        <Text style={styles.subtitle}>
          Choose exactly 2 must-have qualities you can’t live without.
        </Text>

        <Text style={[styles.counterText, { marginTop: 8 }]}>
          💚 Must-haves: {greenSelected.length} / 2
        </Text>

        <ScrollView
          style={styles.flagsList}
          contentContainerStyle={{ paddingBottom: 24 }}
        >
          {GREEN_FLAGS.map(flag => {
            const selected = isGreenSelected(flag.id);

            return (
              <TouchableOpacity
                key={flag.id}
                style={[
                  styles.greenRow,
                  selected && styles.greenRowSelected,
                ]}
                onPress={() => toggleGreenFlag(flag.id)}
              >
                <Text
                  style={[
                    styles.greenLabel,
                    selected && styles.greenLabelSelected,
                  ]}
                >
                  {selected ? '✅ ' : '➕ '}
                  {flag.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <TouchableOpacity
          style={[
            styles.primaryButton,
            !canContinueFromGreenFlags && styles.primaryButtonDisabled,
          ]}
          onPress={handleGreenFlagsContinue}
        >
          <Text style={styles.primaryButtonText}>
            {canContinueFromGreenFlags
              ? 'Continue to your stories 🎭'
              : 'Pick 2 must-haves'}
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
  counterText: {
    fontSize: 13,
    color: '#D1D5DB',
  },
  flagsList: {
    marginTop: 8,
    marginBottom: 12,
  },
  greenRow: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#4B5563',
    marginBottom: 8,
    backgroundColor: '#111827',
  },
  greenRowSelected: {
    backgroundColor: '#14532D',
    borderColor: '#4ADE80',
  },
  greenLabel: {
    fontSize: 14,
    color: '#F9FAFB',
  },
  greenLabelSelected: {
    fontWeight: '700',
  },
  primaryButton: {
    backgroundColor: '#7C3AED',
    paddingVertical: 14,
    borderRadius: 999,
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 12,
  },
  primaryButtonDisabled: {
    opacity: 0.5,
  },
  primaryButtonText: {
    color: 'white',
    fontSize: 17,
    fontWeight: '600',
  },
});
