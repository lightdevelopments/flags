import React from 'react';
import {
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { useSetupContext } from '../../context/SetupContext';
import { getZodiacSign } from '../../constants/flags-data';

export default function BasicSetupScreen() {
  const router = useRouter();
  const {
    name, setName,
    profilePhotoUri, setProfilePhotoUri,
    birthDay, setBirthDay,
    birthMonth, setBirthMonth,
    birthYear, setBirthYear,
    setAge,
    city, setCity,
    setZodiacSign
  } = useSetupContext();

  const handlePickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      alert('We need access to your photos so you can upload a profile picture.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 5],
      quality: 0.8,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      setProfilePhotoUri(result.assets[0].uri);
    }
  };

  const handleBasicContinue = () => {
    if (!name.trim()) {
      alert('Please enter your name.');
      return;
    }

    if (!profilePhotoUri) {
      alert('Please upload a profile picture.');
      return;
    }

    if (!birthDay || !birthMonth || !birthYear || !city) {
      alert('Please fill your full birthdate and city.');
      return;
    }
    const dayNum = Number(birthDay);
    const monthNum = Number(birthMonth);
    const yearNum = Number(birthYear);

    if (
      isNaN(dayNum) ||
      isNaN(monthNum) ||
      isNaN(yearNum) ||
      monthNum < 1 ||
      monthNum > 12 ||
      dayNum < 1 ||
      dayNum > 31 ||
      yearNum < 1900
    ) {
      alert('Please enter a valid birthdate.');
      return;
    }

    const birthDate = new Date(yearNum, monthNum - 1, dayNum);
    if (isNaN(birthDate.getTime())) {
      alert('Please enter a valid birthdate.');
      return;
    }

    const today = new Date();
    let computedAge = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      computedAge--;
    }

    if (computedAge < 0 || computedAge > 120) {
      alert('Please enter a realistic birthdate.');
      return;
    }

    if (computedAge < 18) {
      alert('Flags is only for people 18+. We can’t create a profile for you yet.');
      return;
    }

    const sign = getZodiacSign(dayNum, monthNum);
    setAge(computedAge.toString());
    setZodiacSign(sign);

    router.push('/setup/gender');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.inner}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Tell us the basics 🌍</Text>
        <Text style={styles.subtitle}>
          Your birthdate and city help us place you in the right stories.
        </Text>

        <Text style={styles.fieldLabel}>Name</Text>
        <TextInput
          placeholder="First name or nickname"
          placeholderTextColor="#9CA3AF"
          value={name}
          onChangeText={setName}
          style={styles.input}
        />

        <Text style={styles.fieldLabel}>Birthdate</Text>
        <View style={styles.birthRow}>
          <TextInput
            placeholder="DD"
            placeholderTextColor="#9CA3AF"
            keyboardType="numeric"
            value={birthDay}
            onChangeText={setBirthDay}
            style={[styles.input, styles.birthInput]}
            maxLength={2}
          />
          <TextInput
            placeholder="MM"
            placeholderTextColor="#9CA3AF"
            keyboardType="numeric"
            value={birthMonth}
            onChangeText={setBirthMonth}
            style={[styles.input, styles.birthInput]}
            maxLength={2}
          />
          <TextInput
            placeholder="YYYY"
            placeholderTextColor="#9CA3AF"
            keyboardType="numeric"
            value={birthYear}
            onChangeText={setBirthYear}
            style={[styles.input, styles.birthInputYear]}
            maxLength={4}
          />
        </View>

        <Text style={styles.fieldLabel}>City</Text>
        <TextInput
          placeholder="City"
          placeholderTextColor="#9CA3AF"
          value={city}
          onChangeText={setCity}
          style={styles.input}
        />
        <Text style={styles.fieldLabel}>Profile Photo</Text>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={handlePickImage}
        >
          <Text style={styles.primaryButtonText}>
            Upload profile picture 📸
          </Text>
        </TouchableOpacity>

        {profilePhotoUri && (
          <Image
            source={{ uri: profilePhotoUri }}
            style={{ width: 120, height: 150, borderRadius: 8, marginTop: 10, alignSelf: 'center' }}
          />
        )}
        <TouchableOpacity
          style={[styles.primaryButton, { marginTop: 24 }]}
          onPress={handleBasicContinue}
        >
          <Text style={styles.primaryButtonText}>Continue</Text>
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
  fieldLabel: {
    fontSize: 13,
    color: '#E5E7EB',
    marginBottom: 4,
    marginTop: 4,
  },
  birthRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  birthInput: {
    flex: 1,
    marginBottom: 0,
  },
  birthInputYear: {
    flex: 1.4,
    marginBottom: 0,
  },
  input: {
    borderWidth: 1,
    borderColor: '#4C1D95',
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
    backgroundColor: '#111827',
    color: '#F9FAFB',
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
