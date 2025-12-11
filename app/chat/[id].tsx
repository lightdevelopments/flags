import React from 'react';
import {
  Text,
  TextInput,
  TouchableOpacity,
  View,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSetupContext } from '../../context/SetupContext';
import { ChatMessage } from '../../constants/flags-data';

export default function ChatScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const {
    profiles,
    chatSessions,
    setChatSessions,
    chatInput,
    setChatInput,
    setIsDating,
    setDatingProfile
  } = useSetupContext();

  const profile = profiles.find(p => p.id === Number(id));

  if (!profile) return null;

  const currentMessages = chatSessions[profile.id] || [];

  const handleSendMessage = () => {
    const text = chatInput.trim();
    if (!text) return;

    setChatSessions(prev => {
      const prevMessages = prev[profile.id] || [];
      const newMessage: ChatMessage = {
        id: prevMessages.length + 1,
        from: 'you',
        text,
      };
      return { ...prev, [profile.id]: [...prevMessages, newMessage] };
    });
    setChatInput('');
  };

  const goToDatingMode = () => {
    setIsDating(true);
    setDatingProfile(profile);
    // Ideally navigation resets to home or specialized dating screen, but logic is in Home.
    // We should probably have a separate dating screen.
    router.replace('/dating');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.inner}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
           <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <View style={{ marginTop: 24, marginBottom: 8 }}>
          <Text style={styles.title}>Chat with {profile.name}</Text>
          <Text style={styles.subtitle}>
            The way you talk here will later help Flags learn your real-life
            green & red patterns.
          </Text>
        </View>

        <TouchableOpacity style={styles.datingButton} onPress={goToDatingMode}>
          <Text style={styles.datingButtonText}>Dating ❤️</Text>
          <Text style={styles.datingButtonSubtext}>
            Tap when you both feel it’s more than chatting. Flags will step
            back.
          </Text>
        </TouchableOpacity>

        <ScrollView
          style={{ flex: 1, marginTop: 12 }}
          contentContainerStyle={{ paddingBottom: 16 }}
        >
          {currentMessages.map(msg => (
            <View
              key={msg.id}
              style={[
                styles.chatBubble,
                msg.from === 'you'
                  ? styles.chatBubbleYou
                  : styles.chatBubbleThem,
              ]}
            >
              <Text
                style={[
                  styles.chatText,
                  msg.from === 'you' && { color: 'white' },
                ]}
              >
                {msg.text}
              </Text>
            </View>
          ))}
        </ScrollView>

        <View style={styles.chatInputRow}>
          <TextInput
            style={styles.chatInput}
            placeholder="Type a message..."
            placeholderTextColor="#9CA3AF"
            value={chatInput}
            onChangeText={setChatInput}
          />
          <TouchableOpacity
            style={styles.chatSendButton}
            onPress={handleSendMessage}
          >
            <Text style={styles.chatSendText}>Send</Text>
          </TouchableOpacity>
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
    fontSize: 14,
    color: '#E5E7EB',
    marginBottom: 12,
  },
  datingButton: {
    backgroundColor: '#4C1D95',
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: '#C4B5FD',
  },
  datingButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F9FAFB',
  },
  datingButtonSubtext: {
    fontSize: 12,
    color: '#E5E7EB',
    marginTop: 4,
  },
  chatBubble: {
    maxWidth: '80%',
    borderRadius: 18,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginBottom: 6,
  },
  chatBubbleYou: {
    backgroundColor: '#22C55E',
    alignSelf: 'flex-end',
  },
  chatBubbleThem: {
    backgroundColor: '#374151',
    alignSelf: 'flex-start',
  },
  chatText: {
    fontSize: 14,
    color: '#F9FAFB',
  },
  chatInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 8,
  },
  chatInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#4B5563',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
    backgroundColor: '#111827',
    color: '#F9FAFB',
  },
  chatSendButton: {
    marginLeft: 8,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: '#7C3AED',
  },
  chatSendText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
  },
});
