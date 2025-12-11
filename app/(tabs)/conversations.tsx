import React from 'react';
import {
  Image,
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

export default function ConversationsScreen() {
  const router = useRouter();
  const {
    profiles,
    conversations,
    setConversations,
    setChatSessions,
    setBlockedProfiles,
    setChatProfile,
    setIsDating,
    setDatingProfile,
    chatProfile,
    datingProfile,
  } = useSetupContext();

  const handleUnmatch = (profileId: number) => {
    setConversations(prev => prev.filter(id => id !== profileId));
    setChatSessions(prev => {
      const copy = { ...prev };
      delete copy[profileId];
      return copy;
    });
    setBlockedProfiles(prev =>
      prev.includes(profileId) ? prev : [...prev, profileId],
    );

    if (chatProfile && chatProfile.id === profileId) {
      setChatProfile(null);
      // If we were chatting, we might want to go home, but this is a list view so just update
    }

    if (datingProfile && datingProfile.id === profileId) {
      setIsDating(false);
      setDatingProfile(null);
    }
  };

  const tryStartChat = (profile: any) => {
      setChatProfile(profile);
      router.push(`/chat/${profile.id}`);
  };

  const conversationProfiles = conversations
    .map(id => profiles.find(p => p.id === id) || null)
    .filter(Boolean) as any[]; // cast for now

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.inner}>
        <Text style={styles.title}>Your conversations 💬</Text>
        <Text style={styles.subtitle}>
          Flags limits you to 5 active chats so you don’t drown in noise.
        </Text>

        {conversationProfiles.length === 0 ? (
          <View style={[styles.summaryCard, { marginTop: 8 }]}>
            <Text style={styles.summarySectionTitle}>No active chats</Text>
            <Text style={styles.summaryText}>
              Start talking with someone from the Home screen. Once you reach
              5, you’ll need to unmatch someone before adding a new chat.
            </Text>
          </View>
        ) : (
          <ScrollView
            style={{ marginTop: 8 }}
            contentContainerStyle={{ paddingBottom: 24 }}
          >
            {conversationProfiles.map(profile => (
              <View key={profile.id} style={styles.conversationCard}>
                <View style={styles.conversationHeader}>
                  <Image
                    source={{ uri: profile.photoUrl }}
                    style={styles.conversationPhoto}
                  />
                  <View style={{ flex: 1, marginLeft: 10 }}>
                    <Text style={styles.conversationName}>
                      {profile.name}, {profile.age}
                    </Text>
                    <Text style={styles.conversationHeadline}>
                      {profile.greenHeadline}
                    </Text>
                  </View>
                </View>

                <View style={styles.conversationActionsRow}>
                  <TouchableOpacity
                    style={styles.conversationOpenButton}
                    onPress={() => tryStartChat(profile)}
                  >
                    <Text style={styles.conversationOpenText}>
                      Open chat 💬
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.conversationUnmatchButton}
                    onPress={() => handleUnmatch(profile.id)}
                  >
                    <Text style={styles.conversationUnmatchText}>
                      Unmatch ✖
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </ScrollView>
        )}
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
  conversationCard: {
    backgroundColor: '#111827',
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#4C1D95',
  },
  conversationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  conversationPhoto: {
    width: 52,
    height: 52,
    borderRadius: 999,
    backgroundColor: '#1F2937',
  },
  conversationName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F9FAFB',
  },
  conversationHeadline: {
    fontSize: 13,
    color: '#E5E7EB',
    marginTop: 2,
  },
  conversationActionsRow: {
    flexDirection: 'row',
    marginTop: 10,
    gap: 8,
  },
  conversationOpenButton: {
    flex: 1,
    borderRadius: 999,
    backgroundColor: '#22C55E',
    paddingVertical: 10,
    alignItems: 'center',
  },
  conversationOpenText: {
    color: '#022C22',
    fontWeight: '700',
    fontSize: 14,
  },
  conversationUnmatchButton: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#F97373',
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  conversationUnmatchText: {
    color: '#FCA5A5',
    fontWeight: '600',
    fontSize: 13,
  },
});
