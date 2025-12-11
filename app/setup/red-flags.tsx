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
import { RED_FLAGS } from '../../constants/flags-data';

export default function RedFlagsSetupScreen() {
  const router = useRouter();
  const { dealbreakers, setDealbreakers, liveable, setLiveable } = useSetupContext();

  const isDealbreaker = (id: number) => dealbreakers.includes(id);
  const isLiveable = (id: number) => liveable.includes(id);

  const toggleDealbreaker = (id: number) => {
    if (isDealbreaker(id)) {
      setDealbreakers(prev => prev.filter(d => d !== id));
      return;
    }
    if (isLiveable(id)) {
      setLiveable(prev => prev.filter(l => l !== id));
    }
    setDealbreakers(prev => {
      if (prev.length >= 5) {
        alert('You can choose up to 5 dealbreakers.');
        return prev;
      }
      return [...prev, id];
    });
  };

  const toggleLiveable = (id: number) => {
    if (isLiveable(id)) {
      setLiveable(prev => prev.filter(l => l !== id));
      return;
    }
    if (isDealbreaker(id)) {
      setDealbreakers(prev => prev.filter(d => d !== id));
    }
    setLiveable(prev => {
      if (prev.length >= 2) {
        alert('You can choose exactly 2 liveable red flags.');
        return prev;
      }
      return [...prev, id];
    });
  };

  const canContinueFromRedFlags =
    dealbreakers.length >= 3 &&
    dealbreakers.length <= 5 &&
    liveable.length === 2;

  const handleRedFlagsContinue = () => {
    if (!canContinueFromRedFlags) {
      alert('Choose 3–5 dealbreakers and exactly 2 liveable red flags.');
      return;
    }
    router.push('/setup/green-flags');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.inner}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Your Red Flags 🚩</Text>
        <Text style={styles.subtitle}>
          Choose 3–5 🚫 dealbreakers and 2 😅 reds you can live with.
        </Text>

        <View style={styles.counterRow}>
          <Text style={styles.counterText}>
            🚫 Dealbreakers: {dealbreakers.length} / 5
          </Text>
          <Text style={styles.counterText}>
            😅 Liveable reds: {liveable.length} / 2
          </Text>
        </View>

        <ScrollView
          style={styles.flagsList}
          contentContainerStyle={{ paddingBottom: 24 }}
        >
          {RED_FLAGS.map(flag => {
            const dSelected = isDealbreaker(flag.id);
            const lSelected = isLiveable(flag.id);

            return (
              <View key={flag.id} style={styles.flagRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.flagLabel}>{flag.label}</Text>
                </View>

                <TouchableOpacity
                  style={[
                    styles.flagButton,
                    dSelected && styles.flagButtonDealSelected,
                  ]}
                  onPress={() => toggleDealbreaker(flag.id)}
                >
                  <Text
                    style={[
                      styles.flagButtonText,
                      dSelected && styles.flagButtonTextSelected,
                    ]}
                  >
                    🚫 Dealbreaker
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.flagButton,
                    lSelected && styles.flagButtonLiveSelected,
                  ]}
                  onPress={() => toggleLiveable(flag.id)}
                >
                  <Text
                    style={[
                      styles.flagButtonText,
                      lSelected && styles.flagButtonTextSelected,
                    ]}
                  >
                    😅 Liveable
                  </Text>
                </TouchableOpacity>
              </View>
            );
          })}
        </ScrollView>

        <TouchableOpacity
          style={[
            styles.primaryButton,
            !canContinueFromRedFlags && styles.primaryButtonDisabled,
          ]}
          onPress={handleRedFlagsContinue}
        >
          <Text style={styles.primaryButtonText}>
            {canContinueFromRedFlags
              ? 'Continue to Green Flags 💚'
              : 'Select required reds'}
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
  counterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
    marginTop: 8,
  },
  counterText: {
    fontSize: 13,
    color: '#D1D5DB',
  },
  flagsList: {
    marginTop: 8,
    marginBottom: 12,
  },
  flagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  flagLabel: {
    fontSize: 14,
    color: '#F9FAFB',
  },
  flagButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#4B5563',
    backgroundColor: '#111827',
  },
  flagButtonDealSelected: {
    backgroundColor: '#7F1D1D',
    borderColor: '#F97373',
  },
  flagButtonLiveSelected: {
    backgroundColor: '#78350F',
    borderColor: '#FBBF24',
  },
  flagButtonText: {
    fontSize: 11,
    color: '#E5E7EB',
  },
  flagButtonTextSelected: {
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
  primaryButtonDisabled: {
    opacity: 0.5,
  },
  primaryButtonText: {
    color: 'white',
    fontSize: 17,
    fontWeight: '600',
  },
});
