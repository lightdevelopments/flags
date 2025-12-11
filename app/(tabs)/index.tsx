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
import { useRouter } from 'expo-router';
import { useSetupContext } from '../../context/SetupContext';
import { getRedFlagLabel } from '../../constants/flags-data';

export default function HomeScreen() {
  const router = useRouter();
  const {
    profiles,
    activeProfileIndex,
    setActiveProfileIndex,
    dealbreakers,
    liveable,
    genderPreference,
    zodiacDealbreaker,
    blockedProfiles,
    setSelectedProfile,
    isDating,
    datingProfile,
    conversations,
    setConversations,
    setChatSessions,
    setChatProfile,
    setIsDating,
    setDatingProfile,
    pendingIcebreakers,
    setPendingIcebreakers,
    setActiveIcebreakerProfile
  } = useSetupContext();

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

  const visibleProfiles = profiles.filter(profile => {
    if (blockedProfiles.includes(profile.id)) return false;
    if (profile.redFlags.some((id: number) => dealbreakers.includes(id))) return false;
    if (genderPreference === 'men' && profile.gender !== 'man') return false;
    if (genderPreference === 'women' && profile.gender !== 'woman') return false;
    if (zodiacDealbreaker && profile.zodiac === zodiacDealbreaker) return false;
    return true;
  });

  const activeProfile =
    visibleProfiles.length > 0 && activeProfileIndex < visibleProfiles.length
      ? visibleProfiles[activeProfileIndex]
      : null;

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

  const startIcebreakerOrChat = (profile: any) => {
      // Logic for icebreaker navigation is handled in the setup context usually
      // But here we need to navigate.
      // For now, let's just use tryStartChat or navigate to icebreaker page if we implement it.
      // But based on the refactor, icebreaker should be its own screen.

      const already = conversations.includes(profile.id);
      if (already) {
          tryStartChat(profile);
          return;
      }

      if (conversations.length >= 5) {
          alert('You reached 5 active chats. Unmatch someone before starting a new one.');
          return;
      }

      // Initialize icebreaker in context if needed
      // Actually we should navigate to /chat/icebreaker/[id]
      setActiveIcebreakerProfile(profile);
      router.push(`/chat/icebreaker/${profile.id}`);
  };

  const handleStartTalking = () => {
    if (!activeProfile) return;
    startIcebreakerOrChat(activeProfile);

    if (
      visibleProfiles.length > 0 &&
      activeProfileIndex < visibleProfiles.length - 1
    ) {
      setActiveProfileIndex(i => i + 1);
    }
  };

  const endDating = () => {
    setIsDating(false);
    setDatingProfile(null);
  };

  const goToProfileDetail = (profile: any) => {
    setSelectedProfile(profile);
    router.push(`/profile/${profile.id}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.inner}>
        {isDating && datingProfile ? (
          <>
            <Text style={styles.title}>Explore on Flags 🏠</Text>
            <Text style={styles.subtitle}>
              You told Flags you’re dating {datingProfile.name}. We’re pausing
              new profiles so you can focus on the story in front of you. 💕
            </Text>

            <View style={styles.summaryCard}>
              <Text style={styles.summarySectionTitle}>Current match</Text>
              <Text style={styles.summaryText}>
                {datingProfile.name}, {datingProfile.age} – {datingProfile.city}
              </Text>
              <Text style={[styles.summaryText, { marginTop: 4 }]}>
                {datingProfile.greenHeadline}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => tryStartChat(datingProfile)}
            >
              <Text style={styles.primaryButtonText}>Open chat 💬</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.primaryButton, { backgroundColor: '#4B5563' }]}
              onPress={endDating}
            >
              <Text style={styles.primaryButtonText}>
                I’m back on Flags (debug)
              </Text>
            </TouchableOpacity>

            <Text style={[styles.footerText, { marginTop: 8 }]}>
              In production, Flags would be almost invisible while you’re
              dating — just occasional cute check-ins.
            </Text>
          </>
        ) : (
          <>
            <Text style={styles.title}>Explore on Flags 🏠</Text>
            <Text style={styles.subtitle}>
              One person at a time. Decide: skip or start talking.
            </Text>

            <Text style={styles.counterText}>
              {visibleProfiles.length > 0
                ? `Profile ${
                    Math.min(activeProfileIndex + 1, visibleProfiles.length)
                  } of ${visibleProfiles.length}`
                : 'No profiles right now'}
            </Text>

            {activeProfile ? (
              <>
                <TouchableOpacity
                  activeOpacity={0.9}
                  onPress={() => goToProfileDetail(activeProfile)}
                >
                  <View style={[styles.profileCard, { marginTop: 12 }]}>
                    <Image
                      source={{ uri: activeProfile.photoUrl }}
                      style={styles.profilePhoto}
                    />
                    <Text style={styles.profileName}>
                      {activeProfile.name}, {activeProfile.age}
                    </Text>
                    <Text style={styles.profileCity}>
                      {activeProfile.city} •{' '}
                      {activeProfile.gender === 'woman' ? 'Woman' : 'Man'}
                    </Text>
                    <Text style={styles.profileCity}>
                      Sign: {activeProfile.zodiac}
                    </Text>
                    <Text style={styles.profileHeadline}>
                      {activeProfile.greenHeadline}
                    </Text>

                    {(() => {
                      const {
                        statusLabel,
                        statusColor,
                        statusBg,
                        extraText,
                      } = getProfileCompatibility(activeProfile);
                      return (
                        <>
                          <View
                            style={[
                              styles.profileStatusPill,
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
                            <Text style={styles.profileExtraText}>
                              {extraText}
                            </Text>
                          ) : null}
                        </>
                      );
                    })()}
                  </View>
                </TouchableOpacity>

                <View style={styles.cardActionsRow}>
                  <TouchableOpacity
                    style={styles.skipButton}
                    onPress={() => {
                      if (visibleProfiles.length === 0) return;
                      if (activeProfileIndex < visibleProfiles.length - 1) {
                        setActiveProfileIndex(i => i + 1);
                      } else {
                        alert(
                          'No more profiles in this deck. In a real app, we’d suggest adjusting a preference or waiting for new people.',
                        );
                      }
                    }}
                  >
                    <Text style={styles.skipButtonText}>✖ Skip</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.talkButton}
                    onPress={handleStartTalking}
                  >
                    <Text style={styles.talkButtonText}>
                      💬 Start talking
                    </Text>
                  </TouchableOpacity>
                </View>
              </>
            ) : (
              <View style={[styles.summaryCard, { marginTop: 16 }]}>
                <Text style={styles.summarySectionTitle}>
                  No profiles match… yet
                </Text>
                <Text style={styles.summaryText}>
                  Your dealbreakers or preferences might be strong. In a real
                  app, we’d widen the search or suggest tweaking one setting.
                </Text>
              </View>
            )}
          </>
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
  counterText: {
    fontSize: 13,
    color: '#D1D5DB',
  },
  profileCard: {
    backgroundColor: '#111827',
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#4C1D95',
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
  profileHeadline: {
    fontSize: 14,
    color: '#E5E7EB',
    marginBottom: 8,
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
  profileExtraText: {
    fontSize: 13,
    color: '#E5E7EB',
    marginTop: 4,
  },
  cardActionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    gap: 12,
  },
  skipButton: {
    flex: 1,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#F97373',
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: '#111827',
  },
  skipButtonText: {
    color: '#FCA5A5',
    fontWeight: '600',
    fontSize: 15,
  },
  talkButton: {
    flex: 1,
    borderRadius: 999,
    backgroundColor: '#22C55E',
    paddingVertical: 12,
    alignItems: 'center',
  },
  talkButtonText: {
    color: '#022C22',
    fontWeight: '700',
    fontSize: 15,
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
  footerText: {
    marginTop: 12,
    fontSize: 13,
    color: '#9CA3AF',
  },
});
