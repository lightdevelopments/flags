import React, { createContext, useContext, useState, ReactNode } from 'react';
import {
  Screen,
  RedFlag,
  GreenFlag,
  Scenario,
  ScenarioOption,
  ProfileSummary,
  DemoProfile,
  ChatMessage,
  IcebreakerQuestion,
  GenderPreference,
  ZodiacSign,
  buildScenarioDeck,
  createDemoProfiles,
  RED_FLAGS,
  GREEN_FLAGS,
  SCENARIO_LIBRARY,
} from '../constants/flags-data';
import { supabase } from '../lib/supabaseClient';

interface SetupContextType {
  // Basic info
  name: string;
  setName: (name: string) => void;
  profilePhotoUri: string | null;
  setProfilePhotoUri: (uri: string | null) => void;
  birthDay: string;
  setBirthDay: (day: string) => void;
  birthMonth: string;
  setBirthMonth: (month: string) => void;
  birthYear: string;
  setBirthYear: (year: string) => void;
  age: string;
  setAge: (age: string) => void;
  city: string;
  setCity: (city: string) => void;
  zodiacSign: ZodiacSign | null;
  setZodiacSign: (sign: ZodiacSign | null) => void;
  genderPreference: GenderPreference;
  setGenderPreference: (pref: GenderPreference) => void;
  zodiacDealbreaker: ZodiacSign | null;
  setZodiacDealbreaker: (sign: ZodiacSign | null) => void;

  // Flags
  dealbreakers: number[];
  setDealbreakers: React.Dispatch<React.SetStateAction<number[]>>;
  liveable: number[];
  setLiveable: React.Dispatch<React.SetStateAction<number[]>>;
  greenSelected: number[];
  setGreenSelected: React.Dispatch<React.SetStateAction<number[]>>;

  // Scenarios
  scenarioOrder: Scenario[];
  scenarioIndex: number;
  setScenarioIndex: React.Dispatch<React.SetStateAction<number>>;
  strictScore: number;
  setStrictScore: React.Dispatch<React.SetStateAction<number>>;
  balancedScore: number;
  setBalancedScore: React.Dispatch<React.SetStateAction<number>>;
  chillScore: number;
  setChillScore: React.Dispatch<React.SetStateAction<number>>;
  profileSummary: ProfileSummary | null;
  setProfileSummary: (summary: ProfileSummary | null) => void;

  // Profiles & Chat
  profiles: DemoProfile[];
  activeProfileIndex: number;
  setActiveProfileIndex: React.Dispatch<React.SetStateAction<number>>;
  selectedProfile: DemoProfile | null;
  setSelectedProfile: (profile: DemoProfile | null) => void;
  blockedProfiles: number[];
  setBlockedProfiles: React.Dispatch<React.SetStateAction<number[]>>;
  conversations: number[];
  setConversations: React.Dispatch<React.SetStateAction<number[]>>;
  chatSessions: Record<number, ChatMessage[]>;
  setChatSessions: React.Dispatch<React.SetStateAction<Record<number, ChatMessage[]>>>;
  chatProfile: DemoProfile | null;
  setChatProfile: (profile: DemoProfile | null) => void;
  chatInput: string;
  setChatInput: (text: string) => void;
  isDating: boolean;
  setIsDating: (isDating: boolean) => void;
  datingProfile: DemoProfile | null;
  setDatingProfile: (profile: DemoProfile | null) => void;

  // Icebreakers
  pendingIcebreakers: Record<number, { questions: IcebreakerQuestion[]; currentIndex: number }>;
  setPendingIcebreakers: React.Dispatch<React.SetStateAction<Record<number, { questions: IcebreakerQuestion[]; currentIndex: number }>>>;
  activeIcebreakerProfile: DemoProfile | null;
  setActiveIcebreakerProfile: (profile: DemoProfile | null) => void;

  // Actions
  uploadProfilePhotoToSupabase: () => Promise<string | null>;
  saveProfileToSupabase: (summary: ProfileSummary) => Promise<void>;
}

const SetupContext = createContext<SetupContextType | undefined>(undefined);

export function SetupProvider({ children }: { children: ReactNode }) {
  // Basic info
  const [name, setName] = useState('');
  const [profilePhotoUri, setProfilePhotoUri] = useState<string | null>(null);
  const [birthDay, setBirthDay] = useState('');
  const [birthMonth, setBirthMonth] = useState('');
  const [birthYear, setBirthYear] = useState('');
  const [age, setAge] = useState('');
  const [city, setCity] = useState('');
  const [zodiacSign, setZodiacSign] = useState<ZodiacSign | null>(null);
  const [genderPreference, setGenderPreference] = useState<GenderPreference>('');
  const [zodiacDealbreaker, setZodiacDealbreaker] = useState<ZodiacSign | null>(null);

  // Flags
  const [dealbreakers, setDealbreakers] = useState<number[]>([]);
  const [liveable, setLiveable] = useState<number[]>([]);
  const [greenSelected, setGreenSelected] = useState<number[]>([]);

  // Scenario deck
  const [scenarioOrder] = useState<Scenario[]>(() => buildScenarioDeck(8));
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [strictScore, setStrictScore] = useState(0);
  const [balancedScore, setBalancedScore] = useState(0);
  const [chillScore, setChillScore] = useState(0);
  const [profileSummary, setProfileSummary] = useState<ProfileSummary | null>(null);

  // Profiles
  const [profiles] = useState<DemoProfile[]>(() => createDemoProfiles(12));
  const [activeProfileIndex, setActiveProfileIndex] = useState(0);
  const [selectedProfile, setSelectedProfile] = useState<DemoProfile | null>(null);
  const [blockedProfiles, setBlockedProfiles] = useState<number[]>([]);

  // Chats
  const [conversations, setConversations] = useState<number[]>([]);
  const [chatSessions, setChatSessions] = useState<Record<number, ChatMessage[]>>({});
  const [chatProfile, setChatProfile] = useState<DemoProfile | null>(null);
  const [chatInput, setChatInput] = useState('');
  const [isDating, setIsDating] = useState(false);
  const [datingProfile, setDatingProfile] = useState<DemoProfile | null>(null);

  // Icebreakers
  const [pendingIcebreakers, setPendingIcebreakers] = useState<
    Record<number, { questions: IcebreakerQuestion[]; currentIndex: number }>
  >({});
  const [activeIcebreakerProfile, setActiveIcebreakerProfile] = useState<DemoProfile | null>(null);

  const uploadProfilePhotoToSupabase = async (): Promise<string | null> => {
    try {
      if (!profilePhotoUri) {
        return null;
      }

      const response = await fetch(profilePhotoUri);
      const arrayBuffer = await response.arrayBuffer();
      const bytes = new Uint8Array(arrayBuffer);

      const extMatch = profilePhotoUri.split('.').pop();
      const fileExt = extMatch && extMatch.length <= 4 ? extMatch : 'jpg';
      const filePath = `profile-${Date.now()}.${fileExt}`;

      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('profile-photos')
        .upload(filePath, bytes, {
          contentType: 'image/jpeg',
          upsert: true,
        });

      if (uploadError) {
        console.log('Supabase photo upload error:', uploadError);
        return null;
      }

      const { data: publicData } = supabase.storage
        .from('profile-photos')
        .getPublicUrl(uploadData?.path || filePath);

      return (publicData as any)?.publicUrl || null;
    } catch (err) {
      console.log('Supabase photo upload exception:', err);
      return null;
    }
  };

  const saveProfileToSupabase = async (summary: ProfileSummary) => {
    try {
      const ageNumber = age ? Number(age) : null;
      const photoUrl = await uploadProfilePhotoToSupabase();

      const { data, error } = await supabase.from('flags_profiles').insert([
        {
          name,
          age: Number.isNaN(ageNumber) ? null : ageNumber,
          city: city || null,
          zodiac_sign: zodiacSign || null,
          zodiac_dealbreaker: zodiacDealbreaker || null,
          gender_preference: genderPreference || null,
          style_label: summary.styleLabel,
          style_description: summary.styleDescription,
          dealbreakers: dealbreakers,
          liveable: liveable,
          green_flags: greenSelected,
          photo_url: photoUrl || null,
        },
      ]);

      if (error) {
        console.log('Supabase save error:', error);
      } else {
        console.log('Supabase save success:', data);
      }
    } catch (err) {
      console.log('Supabase save exception:', err);
    }
  };

  const value = {
    name, setName,
    profilePhotoUri, setProfilePhotoUri,
    birthDay, setBirthDay,
    birthMonth, setBirthMonth,
    birthYear, setBirthYear,
    age, setAge,
    city, setCity,
    zodiacSign, setZodiacSign,
    genderPreference, setGenderPreference,
    zodiacDealbreaker, setZodiacDealbreaker,
    dealbreakers, setDealbreakers,
    liveable, setLiveable,
    greenSelected, setGreenSelected,
    scenarioOrder,
    scenarioIndex, setScenarioIndex,
    strictScore, setStrictScore,
    balancedScore, setBalancedScore,
    chillScore, setChillScore,
    profileSummary, setProfileSummary,
    profiles,
    activeProfileIndex, setActiveProfileIndex,
    selectedProfile, setSelectedProfile,
    blockedProfiles, setBlockedProfiles,
    conversations, setConversations,
    chatSessions, setChatSessions,
    chatProfile, setChatProfile,
    chatInput, setChatInput,
    isDating, setIsDating,
    datingProfile, setDatingProfile,
    pendingIcebreakers, setPendingIcebreakers,
    activeIcebreakerProfile, setActiveIcebreakerProfile,
    uploadProfilePhotoToSupabase,
    saveProfileToSupabase,
  };

  return <SetupContext.Provider value={value}>{children}</SetupContext.Provider>;
}

export function useSetupContext() {
  const context = useContext(SetupContext);
  if (context === undefined) {
    throw new Error('useSetupContext must be used within a SetupProvider');
  }
  return context;
}
