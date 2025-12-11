import React from 'react';
import {
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSetupContext } from '../../../context/SetupContext';
import { ICEBREAKER_QUESTIONS, IcebreakerOption, ChatMessage, shuffleArray } from '../../../constants/flags-data';

export default function IcebreakerScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const {
    profiles,
    pendingIcebreakers,
    setPendingIcebreakers,
    chatSessions,
    setChatSessions,
    setConversations,
    setChatProfile
  } = useSetupContext();

  const profile = profiles.find(p => p.id === Number(id));

  // Initialize icebreakers if not present
  React.useEffect(() => {
    if (profile && !pendingIcebreakers[profile.id]) {
       const shuffled = shuffleArray(ICEBREAKER_QUESTIONS);
       const questions = shuffled.slice(0, 2);
       setPendingIcebreakers(prev => ({
         ...prev,
         [profile.id]: { questions, currentIndex: 0 },
       }));
    }
  }, [profile, pendingIcebreakers, setPendingIcebreakers]);

  if (!profile) return null;

  const pending = pendingIcebreakers[profile.id];

  const handleIcebreakerAnswer = (option: IcebreakerOption) => {
    if (!pending) return;

    const { questions, currentIndex } = pending;
    const question = questions[currentIndex];
    const baseMessages = chatSessions[profile.id] || [];

    let nextId = baseMessages.length + 1;
    const newMessages: ChatMessage[] = [];

    // Them asking the question
    newMessages.push({
      id: nextId++,
      from: 'them',
      text: question.prompt,
    });

    // You answering with the chosen option
    newMessages.push({
      id: nextId++,
      from: 'you',
      text: option.label,
    });

    const isLast = currentIndex === questions.length - 1;

    // After the second question, add a playful bridge into real chat
    if (isLast) {
      newMessages.push({
        id: nextId++,
        from: 'them',
        text: 'Love that. Okay, now we can talk like humans 😄',
      });
    }

    // Save messages
    setChatSessions(prev => ({
      ...prev,
      [profile.id]: [...baseMessages, ...newMessages],
    }));

    if (!isLast) {
      // Move to next question
      setPendingIcebreakers(prev => ({
        ...prev,
        [profile.id]: { questions, currentIndex: currentIndex + 1 },
      }));
    } else {
      // Finish icebreaker flow
      setPendingIcebreakers(prev => {
        const copy = { ...prev };
        delete copy[profile.id];
        return copy;
      });

      setConversations(prev =>
        prev.includes(profile.id) ? prev : [...prev, profile.id],
      );

      setChatProfile(profile);
      router.replace(`/chat/${profile.id}`);
    }
  };

  const tryStartChat = () => {
    setChatProfile(profile);
    router.replace(`/chat/${profile.id}`);
  };

  if (!pending) {
      return (
        <SafeAreaView style={styles.container}>
            <View style={styles.inner}>
                  <Text style={styles.subtitle}>
                    Something went off with this icebreaker. Let’s jump to chat.
                  </Text>
                  <TouchableOpacity
                    style={styles.primaryButton}
                    onPress={tryStartChat}
                  >
                    <Text style={styles.primaryButtonText}>Go to chat</Text>
                  </TouchableOpacity>
            </View>
        </SafeAreaView>
      )
  }

  const { questions, currentIndex } = pending;
  const question = questions[currentIndex];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.inner}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <View style={{ marginTop: 24 }}>
            <Text style={styles.title}>
            Warm-up with {profile.name} 💬
            </Text>
            <Text style={styles.subtitle}>
            2 quick questions before the real conversation starts.
            </Text>

            <Text style={[styles.counterText, { marginTop: 8 }]}>
            Question {currentIndex + 1} of {questions.length}
            </Text>

            <View style={[styles.summaryCard, { marginTop: 16 }]}>
            <Text style={styles.summarySectionTitle}>Icebreaker</Text>
            <Text style={styles.summaryText}>{question.prompt}</Text>
            </View>

            <View style={{ marginTop: 12, gap: 10 }}>
            {question.options.map(opt => (
                <TouchableOpacity
                key={opt.id}
                style={styles.scenarioButtonNeutral}
                onPress={() => handleIcebreakerAnswer(opt)}
                >
                <Text style={styles.scenarioButtonText}>{opt.label}</Text>
                </TouchableOpacity>
            ))}
            </View>

            <Text style={[styles.footerText, { marginTop: 16 }]}>
            Your answers appear as the first messages between you. After
            that, it’s all you two.
            </Text>
        </View>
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
    paddingVertical: 10,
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
  scenarioButtonNeutral: {
    backgroundColor: '#374151',
    borderRadius: 12,
    padding: 12,
  },
  scenarioButtonText: {
    fontSize: 14,
    color: '#F9FAFB',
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
