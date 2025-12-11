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
import { categoryLabel, ScenarioOption, RED_FLAGS, GREEN_FLAGS, ProfileSummary } from '../../constants/flags-data';

export default function ScenarioSetupScreen() {
  const router = useRouter();
  const {
    scenarioOrder,
    scenarioIndex,
    setScenarioIndex,
    strictScore,
    setStrictScore,
    balancedScore,
    setBalancedScore,
    chillScore,
    setChillScore,
    dealbreakers,
    liveable,
    greenSelected,
    setProfileSummary,
    saveProfileToSupabase
  } = useSetupContext();

  const currentScenario = scenarioOrder[scenarioIndex];
  const totalScenarios = scenarioOrder.length;

  const handleScenarioChoice = (option: ScenarioOption) => {
    let newStrict = strictScore;
    let newBalanced = balancedScore;
    let newChill = chillScore;

    if (option.impact === 'strict') newStrict += 1;
    if (option.impact === 'balanced') newBalanced += 1;
    if (option.impact === 'chill') newChill += 1;

    setStrictScore(newStrict);
    setBalancedScore(newBalanced);
    setChillScore(newChill);

    if (scenarioIndex < totalScenarios - 1) {
      setScenarioIndex(i => i + 1);
      return;
    }

    // Done with scenarios, calculate summary
    let styleLabel = '';
    let styleDescription = '';

    if (newStrict >= newBalanced && newStrict >= newChill) {
      styleLabel = 'Firm on red flags';
      styleDescription =
        "You lean clear and firm on boundaries. Your profile will favor people who are emotionally responsible, consistent, and less likely to cross lines.";
    } else if (newChill >= newBalanced && newChill >= newStrict) {
      styleLabel = 'Flexible & chill';
      styleDescription =
        "You’re more relaxed around ambiguity. Your profile will allow more variety, but we’ll still try to protect you from the major 🚩 patterns.";
    } else {
      styleLabel = 'Balanced & growth-oriented';
      styleDescription =
        "You like to talk things through and give space for growth. Your profile will look for people who can communicate and improve, not just be “perfect”.";
    }

    const dealLabels = RED_FLAGS.filter(f => dealbreakers.includes(f.id)).map(
      f => f.label,
    );
    const liveLabels = RED_FLAGS.filter(f => liveable.includes(f.id)).map(
      f => f.label,
    );
    const greenLabels = GREEN_FLAGS.filter(g =>
      greenSelected.includes(g.id),
    ).map(g => g.label);

    const summary: ProfileSummary = {
      styleLabel,
      styleDescription,
      dealLabels,
      liveLabels,
      greenLabels,
    };

    setProfileSummary(summary);
    saveProfileToSupabase(summary);
    router.push('/setup/summary');
  };

  if (!currentScenario) return null;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.inner}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.title}>{currentScenario.title}</Text>
        <Text style={styles.subtitle}>{currentScenario.description}</Text>

        <Text style={[styles.counterText, { marginTop: 4 }]}>
          {categoryLabel(currentScenario.category)}
        </Text>

        <Text style={[styles.subtitle, { marginTop: 8, fontSize: 14 }]}>
          {currentScenario.question}
        </Text>

        <Text style={[styles.counterText, { marginTop: 8 }]}>
          Scenario {scenarioIndex + 1} of {totalScenarios}
        </Text>

        <View style={{ marginTop: 16, gap: 10 }}>
          {currentScenario.options.map(option => {
            let buttonStyle;
            if (option.style === 'red') buttonStyle = styles.scenarioButtonRed;
            else if (option.style === 'green') buttonStyle = styles.scenarioButtonGreen;
            else buttonStyle = styles.scenarioButtonNeutral;

            return (
              <TouchableOpacity
                key={option.id}
                style={buttonStyle}
                onPress={() => handleScenarioChoice(option)}
              >
                <Text style={styles.scenarioButtonText}>{option.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={[styles.footerText, { marginTop: 20 }]}>
          Flags will remember how you move through these stories and quietly
          build your red & green profile in the background.
        </Text>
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
  scenarioButtonRed: {
    backgroundColor: '#7F1D1D',
    borderRadius: 12,
    padding: 12,
  },
  scenarioButtonNeutral: {
    backgroundColor: '#374151',
    borderRadius: 12,
    padding: 12,
  },
  scenarioButtonGreen: {
    backgroundColor: '#14532D',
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
});
