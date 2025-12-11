import React from 'react';
import {
  Image,
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSetupContext } from '../../context/SetupContext';
import { getRedFlagLabel } from '../../constants/flags-data';

export default function ProfileDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { profiles, dealbreakers, liveable, setActiveIcebreakerProfile, conversations, setConversations, setChatSessions, setChatProfile } = useSetupContext();

  const profile = profiles.find(p => p.id === Number(id));

  if (!profile) {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.inner}>
                <Text style={styles.title}>Profile Not Found</Text>
            </View>
        </SafeAreaView>
    );
  }

  const getProfileCompatibility = (profile: any) => {
    const hasDealbreaker =
      profile.redFlags.some((id: number) => dealbreakers.includes(id));
    const hasAnyRed = profile.redFlags.length > 0;
    const hasOnlyLiveable =
      hasAnyRed &&
      profile.redFlags.every((id: number) => liveable.includes(id)) &&
      !hasDealbreaker;

    let statusLabel = '';
    let statusColor = '';
    let statusBg: string | undefined = undefined;
    let extraText = '';

    if (hasDealbreaker) {
      statusLabel = '🚫 Hidden (dealbreaker)';
      statusColor = '#F97373';
      statusBg = '#7F1D1D';
      const firstHit = profile.redFlags.find((id: number) =>
        dealbreakers.includes(id),
      );
      if (firstHit) {
        extraText = `Hits your dealbreaker: ${getRedFlagLabel(firstHit)}`;
      }
    } else if (hasOnlyLiveable) {
      statusLabel = '😅 Shown (contains your liveable reds)';
      statusColor = '#FBBF24';
      statusBg = '#78350F';
      extraText = 'They have behaviors you said you can live with.';
    } else {
      statusLabel = '💚 Fully compatible with your flags';
      statusColor = '#4ADE80';
      statusBg = '#14532D';
      extraText = 'No known dealbreakers based on your current setup.';
    }

    return { statusLabel, statusColor, statusBg, extraText };
  };

  const tryStartChat = (profile: any) => {
      const already = conversations.includes(profile.id);

      if (!already && conversations.length >= 5) {
        alert('You reached 5 active chats. Unmatch someone before starting a new one.');
        return;
      }

      if (!already) {
        setConversations(prev => [...prev, profile.id]);
      }

      setChatSessions(prev => {
        if (prev[profile.id]) return prev;
        return { ...prev, [profile.id]: [] };
      });

      setChatProfile(profile);
      router.push(`/chat/${profile.id}`);
  };

  const startIcebreakerOrChat = () => {
      const already = conversations.includes(profile.id);
      if (already) {
          tryStartChat(profile);
          return;
      }

      if (conversations.length >= 5) {
          alert('You reached 5 active chats. Unmatch someone before starting a new one.');
          return;
      }

      setActiveIcebreakerProfile(profile);
      router.push(`/chat/icebreaker/${profile.id}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.inner}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <View style={{ alignItems: 'center', marginTop: 40 }}>
          <Image
            source={{ uri: profile.photoUrl }}
            style={[styles.profilePhoto, { marginBottom: 8 }]}
          />
          <Text style={[styles.profileName, { marginTop: 4 }]}>
            {profile.name}, {profile.age}
          </Text>
          <Text style={styles.profileCity}>{profile.city}</Text>
          <Text style={styles.profileCity}>
            Sign: {profile.zodiac}
          </Text>
        </View>

        <View style={[styles.summaryCard, { marginTop: 16 }]}>
          <Text style={styles.summarySectionTitle}>Headline</Text>
          <Text style={styles.summaryText}>
            {profile.greenHeadline}
          </Text>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summarySectionTitle}>
            Compatibility with your flags
          </Text>
          {(() => {
            const { statusLabel, statusColor, statusBg, extraText } =
              getProfileCompatibility(profile);
            return (
              <View>
                <View
                  style={[
                    styles.profileStatusPill,
                    { alignSelf: 'flex-start', marginTop: 4 },
                    statusBg ? { backgroundColor: statusBg } : null,
                  ]}
                >
                  <Text
                    style={[
                      styles.profileStatusText,
                      { color: statusColor },
                    ]}
                  >
                    {statusLabel}
                  </Text>
                </View>
                {extraText ? (
                  <Text style={[styles.summaryText, { marginTop: 6 }]}>
                    {extraText}
                  </Text>
                ) : null}
              </View>
            );
          })()}
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summarySectionTitle}>Their red flags</Text>
          {profile.redFlags.length === 0 ? (
            <Text style={styles.summaryText}>None we know of yet.</Text>
          ) : (
            profile.redFlags.map((id: number) => (
              <Text key={id} style={styles.summaryBullet}>
                • {getRedFlagLabel(id)}
              </Text>
            ))
          )}
        </View>

        <TouchableOpacity
          style={styles.primaryButton}
           onPress={startIcebreakerOrChat}
        >
          <Text style={styles.primaryButtonText}>Start chat 💬</Text>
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
    position: 'absolute',
    top: 0,
    left: 0,
    paddingHorizontal: 20,
    paddingVertical: 16,
    zIndex: 10,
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
  profilePhoto: {
    width: '100%',
    height: 220,
    borderRadius: 12,
    marginBottom: 8,
    backgroundColor: '#1F2937',
  },
  profileName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#F9FAFB',
  },
  profileCity: {
    fontSize: 14,
    color: '#D1D5DB',
    marginBottom: 2,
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
  profileStatusPill: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginTop: 4,
  },
  profileStatusText: {
    fontSize: 12,
    fontWeight: '600',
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
