import React, { useState } from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { supabase } from '../../lib/supabaseClient';
type Screen =
  | 'welcome'
  | 'basic'
  | 'genderPref'
  | 'zodiacDealbreaker'
  | 'redFlags'
  | 'greenFlags'
  | 'scenario'
  | 'summary'
  | 'home'
  | 'profileDetail'
  | 'icebreaker'
  | 'chat'
  | 'datingMode'
  | 'myProfile'
  | 'conversations';

type RedFlag = {
  id: number;
  label: string;
};

type GreenFlag = {
  id: number;
  label: string;
};

type ScenarioOptionImpact = 'strict' | 'balanced' | 'chill';

type ScenarioOption = {
  id: 'A' | 'B' | 'C';
  label: string;
  impact: ScenarioOptionImpact;
  style: 'red' | 'neutral' | 'green';
};

type ScenarioCategory = 'dilemma' | 'moral' | 'temptation' | 'fairytale' | 'chaos';

type Scenario = {
  id: number;
  title: string;
  description: string;
  question: string;
  category: ScenarioCategory;
  options: ScenarioOption[];
};

type ProfileSummary = {
  styleLabel: string;
  styleDescription: string;
  dealLabels: string[];
  liveLabels: string[];
  greenLabels: string[];
};

type DemoGender = 'woman' | 'man';

type ZodiacSign =
  | 'Aries'
  | 'Taurus'
  | 'Gemini'
  | 'Cancer'
  | 'Leo'
  | 'Virgo'
  | 'Libra'
  | 'Scorpio'
  | 'Sagittarius'
  | 'Capricorn'
  | 'Aquarius'
  | 'Pisces';

type DemoProfile = {
  id: number;
  name: string;
  age: number;
  city: string;
  gender: DemoGender;
  zodiac: ZodiacSign;
  greenHeadline: string;
  redFlags: number[];
  photoUrl: string;
};

type ChatMessage = {
  id: number;
  from: 'you' | 'them';
  text: string;
};
type IcebreakerOption = {
  id: 'A' | 'B' | 'C';
  label: string;
};

type IcebreakerQuestion = {
  id: number;
  prompt: string;
  options: IcebreakerOption[];
};
type GenderPreference = 'women' | 'men' | 'everyone' | '';

// --- Flags data ---

const RED_FLAGS: RedFlag[] = [
  { id: 1, label: 'Avoids accountability' },
  { id: 2, label: 'Lies or hides things' },
  { id: 3, label: 'Manipulative' },
  { id: 4, label: 'Excessive jealousy' },
  { id: 5, label: 'Controls partner’s behavior' },
  { id: 6, label: 'Love bombing early' },
  { id: 7, label: 'Emotionally unavailable' },
  { id: 8, label: 'No empathy' },
  { id: 9, label: 'Poor anger control' },
  { id: 10, label: 'Avoids communication' },
  { id: 11, label: 'Stonewalls during conflict' },
  { id: 12, label: 'Disrespects boundaries' },
  { id: 13, label: 'Flirts with others secretly' },
  { id: 14, label: 'Gaslighting tendencies' },
  { id: 15, label: 'Financial irresponsibility' },
  { id: 16, label: 'Addictive behaviors' },
  { id: 17, label: 'Chronically negative mindset' },
  { id: 18, label: 'Victim mentality' },
  { id: 19, label: 'Unstable lifestyle' },
  { id: 20, label: 'Seeks constant validation' },
];

const GREEN_FLAGS: GreenFlag[] = [
  { id: 1, label: 'Honest & transparent' },
  { id: 2, label: 'Emotionally mature' },
  { id: 3, label: 'Good communicator' },
  { id: 4, label: 'Takes accountability' },
  { id: 5, label: 'Respects boundaries' },
  { id: 6, label: 'Consistent & reliable' },
  { id: 7, label: 'Empathetic' },
  { id: 8, label: 'Secure attachment' },
  { id: 9, label: 'Growth-oriented' },
  { id: 10, label: 'Supportive partner' },
  { id: 11, label: 'Calm under pressure' },
  { id: 12, label: 'Self-aware' },
];

// --- Icebreaker questions (20 total) ---

const ICEBREAKER_QUESTIONS: IcebreakerQuestion[] = [
  {
    id: 1,
    prompt: 'Perfect Sunday with someone you like – what are we doing?',
    options: [
      { id: 'A', label: 'Slow morning, coffee, walks, deep talks ☕️🌳' },
      { id: 'B', label: 'Beach / nature all day, no plans 🌊' },
      { id: 'C', label: 'Brunch, city exploring, and maybe a drink later 🍸' },
    ],
  },
  {
    id: 2,
    prompt: 'What feels more attractive to you on a first date?',
    options: [
      { id: 'A', label: 'Someone who’s genuinely curious and asks real questions 💬' },
      { id: 'B', label: 'Someone who makes me laugh and keeps it light 😂' },
      { id: 'C', label: 'Someone confident and flirty who goes for what they want 😏' },
    ],
  },
  {
    id: 3,
    prompt: 'You had a rough day. How would you *love* a partner to respond?',
    options: [
      { id: 'A', label: 'Listen, no fixing, just “I’m here for you.” 🫶' },
      { id: 'B', label: 'Distract me with memes, food, and something fun 😂🍕' },
      { id: 'C', label: 'Give me space but send a “thinking of you” text 🌙' },
    ],
  },
  {
    id: 4,
    prompt: 'Biggest green flag in texting style?',
    options: [
      { id: 'A', label: 'Replying consistently without playing games 📲' },
      { id: 'B', label: 'Thoughtful messages that show they read what I said 🧠' },
      { id: 'C', label: 'Flirty, fun energy that makes me smile 🔥' },
    ],
  },
  {
    id: 5,
    prompt: 'You can only keep one in a relationship:',
    options: [
      { id: 'A', label: 'Deep emotional connection 💗' },
      { id: 'B', label: 'Spontaneous fun and adventure ✈️' },
    ],
  },
  {
    id: 6,
    prompt: 'What’s more romantic to you?',
    options: [
      { id: 'A', label: 'Remembering tiny details I mentioned weeks ago 🧠' },
      { id: 'B', label: 'Unexpected dates and surprises 🎁' },
      { id: 'C', label: 'Physical affection and being close 🤍' },
    ],
  },
  {
    id: 7,
    prompt: 'You see “online” but no reply for a few hours. What’s your vibe?',
    options: [
      { id: 'A', label: 'If we’re serious, I prefer a quick “busy, talk later.” ⏳' },
      { id: 'B', label: 'People have lives. I don’t stress as long as they show up overall 😌' },
      { id: 'C', label: 'I’ll notice, but I won’t double text. My peace first 🧘‍♀️' },
    ],
  },
  {
    id: 8,
    prompt: 'What kind of attraction hits you harder?',
    options: [
      { id: 'A', label: 'Emotional + intellectual – deep vibe first 🧠💗' },
      { id: 'B', label: 'Physical chemistry – spark first, depth after 🔥' },
      { id: 'C', label: 'It’s the way they treat people around them ✨' },
    ],
  },
  {
    id: 9,
    prompt: 'Pick a dating “rule” you secretly live by:',
    options: [
      { id: 'A', label: 'If I feel small or confused, I’m out 🚪' },
      { id: 'B', label: 'If we can’t laugh together, I’m out 😂' },
      { id: 'C', label: 'If we don’t respect each other’s time, I’m out ⏰' },
    ],
  },
  {
    id: 10,
    prompt: 'What’s your ideal first message from someone who likes you?',
    options: [
      { id: 'A', label: 'Something specific about my profile, not just “hey” 👀' },
      { id: 'B', label: 'A funny opener that makes me answer instantly 😄' },
      { id: 'C', label: 'Direct: “I’d love to get to know you more.” 🫶' },
    ],
  },
  {
    id: 11,
    prompt: 'You get butterflies more from:',
    options: [
      { id: 'A', label: 'Consistency over time 🧱' },
      { id: 'B', label: 'Bold moments and surprises 💥' },
    ],
  },
  {
    id: 12,
    prompt: 'What type of date sounds more “you”?',
    options: [
      { id: 'A', label: 'Walk + coffee + wandering into random conversations ☕️🚶' },
      { id: 'B', label: 'Drinks somewhere cosy with good music 🍷' },
      { id: 'C', label: 'Activity date: bowling, arcade, cooking, something fun 🎳' },
    ],
  },
  {
    id: 13,
    prompt: 'If we argue, what do you hope we’re both able to do?',
    options: [
      { id: 'A', label: 'Stay respectful and not say stuff we can’t take back 🧊' },
      { id: 'B', label: 'Cool off and then really talk it through 🧠' },
      { id: 'C', label: 'Still show care even while annoyed (small check-ins) 💗' },
    ],
  },
  {
    id: 14,
    prompt: 'What do you secretly find super attractive?',
    options: [
      { id: 'A', label: 'Someone passionate about something, even if I don’t get it 🔥' },
      { id: 'B', label: 'Someone low-drama who’s just…emotionally stable 😌' },
      { id: 'C', label: 'Someone playful and a bit chaotic but loyal 😈' },
    ],
  },
  {
    id: 15,
    prompt: 'Your partner posts on social media a lot. What matters more?',
    options: [
      { id: 'A', label: 'How they treat me offline, not what’s posted 📵' },
      { id: 'B', label: 'That we agree about boundaries with content & flirting 🧠' },
      { id: 'C', label: 'We don’t have to post each other, but no shady behavior 👀' },
    ],
  },
  {
    id: 16,
    prompt: 'You had an amazing first date. What do you do after?',
    options: [
      { id: 'A', label: 'Text that I enjoyed it and suggest seeing them again 😊' },
      { id: 'B', label: 'Wait a bit, but definitely reach out within a day 🔁' },
      { id: 'C', label: 'If they want me, they’ll text first. I’m patient 😏' },
    ],
  },
  {
    id: 17,
    prompt: 'What scares you more in relationships?',
    options: [
      { id: 'A', label: 'Emotional distance and disconnection 🥶' },
      { id: 'B', label: 'Too much intensity too fast, then burnout 🔥' },
      { id: 'C', label: 'Feeling like I’m not fully myself with them 🎭' },
    ],
  },
  {
    id: 18,
    prompt: 'Where do you feel the most “yourself” on a date?',
    options: [
      { id: 'A', label: 'Somewhere quiet where we can really talk 🗣️' },
      { id: 'B', label: 'Doing something fun so we can be silly 🎯' },
      { id: 'C', label: 'At home cooking or ordering food, just vibing 🛋️' },
    ],
  },
  {
    id: 19,
    prompt: 'What’s your attitude towards love?',
    options: [
      { id: 'A', label: 'Slow burn, deep roots. I’m patient 🌱' },
      { id: 'B', label: 'If the vibe is right, I dive in 🏊‍♂️' },
      { id: 'C', label: 'I’m open but protect my heart first 🛡️' },
    ],
  },
  {
    id: 20,
    prompt: 'Which compliment would mean the most to you?',
    options: [
      { id: 'A', label: '“I feel safe and seen with you.” 🤗' },
      { id: 'B', label: '“You make everything more fun.” 🎉' },
      { id: 'C', label: '“You inspire me to be better.” ✨' },
    ],
  },
];

// --- Scenario library (expandable) ---

const SCENARIO_LIBRARY: Scenario[] = [
  // 1. Dilemmas
  {
    id: 1,
    title: 'Running late ⏰',
    description:
      "You’re on a second date. They show up 25 minutes late, a bit distracted, and say: “Traffic was crazy anyway.” There’s no real apology.",
    question: 'How does this land for you?',
    category: 'dilemma',
    options: [
      {
        id: 'A',
        label: '🚩 A: Big red flag. I’d probably not continue seeing them.',
        impact: 'strict',
        style: 'red',
      },
      {
        id: 'B',
        label: '😐 B: I’d mention it, see how they react, maybe give another chance.',
        impact: 'balanced',
        style: 'neutral',
      },
      {
        id: 'C',
        label: '😅 C: Stuff happens. If it’s not a pattern, I wouldn’t stress.',
        impact: 'chill',
        style: 'green',
      },
    ],
  },
  {
    id: 2,
    title: 'The active ex 📱',
    description:
      "Their ex still comments heart emojis on their posts, and you notice they reply sometimes. They tell you it’s “no big deal, we’re just cool.”",
    question: 'What do you do with that info?',
    category: 'dilemma',
    options: [
      {
        id: 'A',
        label: '🚩 A: Hard no. If boundaries with exes aren’t clear, I’m out.',
        impact: 'strict',
        style: 'red',
      },
      {
        id: 'B',
        label: '😐 B: I’d talk about it, set a boundary, and see if they respect it.',
        impact: 'balanced',
        style: 'neutral',
      },
      {
        id: 'C',
        label: '😅 C: As long as they’re honest with me, I won’t overthink it.',
        impact: 'chill',
        style: 'green',
      },
    ],
  },

  // 2. Moral choices
  {
    id: 3,
    title: 'Envelope of cash 💸',
    description:
      "You stop for gas and notice a thick envelope on the floor near the pump. Inside: a ridiculous amount of cash and no ID.",
    question: 'What would you do?',
    category: 'moral',
    options: [
      {
        id: 'A',
        label: '🧭 A: Go inside, give it to the cashier, hope the owner comes back.',
        impact: 'strict',
        style: 'green',
      },
      {
        id: 'B',
        label: '😐 B: Keep part of it “for the trouble” and turn in the rest.',
        impact: 'balanced',
        style: 'neutral',
      },
      {
        id: 'C',
        label: '😈 C: Pocket it. No name, no proof. Universe just tipped me.',
        impact: 'chill',
        style: 'red',
      },
    ],
  },
  {
    id: 4,
    title: 'Group bullying in chat 💬',
    description:
      "You’re added to a group chat where people start roasting someone who isn’t there. Your match sends you screenshots laughing about it.",
    question: 'How do you respond?',
    category: 'moral',
    options: [
      {
        id: 'A',
        label: '🚩 A: I’d tell them I’m not into this and take distance.',
        impact: 'strict',
        style: 'red',
      },
      {
        id: 'B',
        label: '😐 B: I’d say it makes me uncomfortable but stay and see if it stops.',
        impact: 'balanced',
        style: 'neutral',
      },
      {
        id: 'C',
        label: '😅 C: I’d ignore it and change the subject.',
        impact: 'chill',
        style: 'green',
      },
    ],
  },

  // 3. Temptations
  {
    id: 5,
    title: 'That “harmless” DM 📥',
    description:
      "You’re dating someone from Flags. Out of nowhere, a very attractive person slides into your DMs and openly flirts.",
    question: 'What do you do?',
    category: 'temptation',
    options: [
      {
        id: 'A',
        label: '🛑 A: I shut it down or ignore it. I’m focusing on my person.',
        impact: 'strict',
        style: 'green',
      },
      {
        id: 'B',
        label: '😐 B: I respond politely but keep it “friendly”.',
        impact: 'balanced',
        style: 'neutral',
      },
      {
        id: 'C',
        label: '🔥 C: I flirt back a bit. It doesn’t mean I’ll do anything…right?',
        impact: 'chill',
        style: 'red',
      },
    ],
  },
  {
    id: 6,
    title: 'Late night “what if” 🍷',
    description:
      "It’s 1 AM. Your ex texts: “I miss talking to you. Can we catch up? Just as friends.” You’re currently getting to know someone new.",
    question: 'How do you handle it?',
    category: 'temptation',
    options: [
      {
        id: 'A',
        label: '🚫 A: I don’t answer or I set a clear boundary.',
        impact: 'strict',
        style: 'red',
      },
      {
        id: 'B',
        label: '😐 B: I answer but keep it short and transparent with my new person.',
        impact: 'balanced',
        style: 'neutral',
      },
      {
        id: 'C',
        label: '😅 C: I answer and keep it secret unless it becomes serious.',
        impact: 'chill',
        style: 'green',
      },
    ],
  },

  // 4. Everyday behavior
  {
    id: 7,
    title: 'Phone at dinner 🍽️',
    description:
      "You’re out having dinner and they keep checking their phone, laughing at memes, and say “sorry, group chat is wild tonight” — but it keeps going.",
    question: 'How do you feel?',
    category: 'dilemma',
    options: [
      {
        id: 'A',
        label: '🚩 A: That’s disrespectful. I’d probably not see them again.',
        impact: 'strict',
        style: 'red',
      },
      {
        id: 'B',
        label: '😐 B: I’d tell them it bothers me and see if they change it.',
        impact: 'balanced',
        style: 'neutral',
      },
      {
        id: 'C',
        label: '😅 C: Mildly annoying, but I can live with it if they’re great otherwise.',
        impact: 'chill',
        style: 'green',
      },
    ],
  },
  {
    id: 8,
    title: 'Money “forgetfulness” 💸',
    description:
      "You covered the last date because they “forgot their wallet.” This time, they “forgot to transfer” you back and act like it didn’t happen.",
    question: 'What does this say to you?',
    category: 'dilemma',
    options: [
      {
        id: 'A',
        label: '🚩 A: I hate this. Financial responsibility is non-negotiable.',
        impact: 'strict',
        style: 'red',
      },
      {
        id: 'B',
        label: '😐 B: I’d bring it up clearly and see if they handle it like an adult.',
        impact: 'balanced',
        style: 'neutral',
      },
      {
        id: 'C',
        label: '😅 C: Depends on their situation. I’d give them more time.',
        impact: 'chill',
        style: 'green',
      },
    ],
  },
  {
    id: 9,
    title: 'Public teasing 🎭',
    description:
      "You’re with their friends and they make a joke about something you’re insecure about. Everyone laughs. Later they say, “I was just joking, relax.”",
    question: 'What do you do?',
    category: 'dilemma',
    options: [
      {
        id: 'A',
        label: '🚩 A: That’s a dealbreaker. I need respect in public.',
        impact: 'strict',
        style: 'red',
      },
      {
        id: 'B',
        label: '😐 B: I’d explain how it made me feel and see if it happens again.',
        impact: 'balanced',
        style: 'neutral',
      },
      {
        id: 'C',
        label: '😅 C: If it’s rare and they’re sweet otherwise, I’ll let it pass.',
        impact: 'chill',
        style: 'green',
      },
    ],
  },

  // 5. Fairytale / weird
  {
    id: 10,
    title: 'The love potion 🧪',
    description:
      "A witch appears in your kitchen (yes, fully casually) and offers you a potion: “If you drink this, the person you like will fall for you instantly. No side effects, but it won’t be free will anymore.”",
    question: 'Do you use it?',
    category: 'fairytale',
    options: [
      {
        id: 'A',
        label: '🧡 A: Never. Love without free will isn’t love.',
        impact: 'strict',
        style: 'green',
      },
      {
        id: 'B',
        label: '😐 B: I joke about it, but in reality I’d probably say no.',
        impact: 'balanced',
        style: 'neutral',
      },
      {
        id: 'C',
        label: '😈 C: For my soulmate? I’d be very tempted to say yes.',
        impact: 'chill',
        style: 'red',
      },
    ],
  },
  {
    id: 11,
    title: 'Alternate universe ex 🌌',
    description:
      "You wake up in a universe where your most intense ex is your co-worker and everything between you “never happened” — but you remember everything.",
    question: 'How do you play it?',
    category: 'fairytale',
    options: [
      {
        id: 'A',
        label: '🚫 A: I keep my distance. I know how this story goes.',
        impact: 'strict',
        style: 'red',
      },
      {
        id: 'B',
        label: '😐 B: I’m polite, maybe curious, but I protect myself.',
        impact: 'balanced',
        style: 'neutral',
      },
      {
        id: 'C',
        label: '🔥 C: I treat it like a second chance and see what happens.',
        impact: 'chill',
        style: 'green',
      },
    ],
  },

  // 6. Chaos choices
  {
    id: 12,
    title: 'Instant influencer 📸',
    description:
      "Overnight, one of your videos about relationships blows up. You now have 500k followers, and brands start offering deals – but they want more drama, more “toxic stories”.",
    question: 'How do you handle your new “brand”?',
    category: 'chaos',
    options: [
      {
        id: 'A',
        label: '🧭 A: I keep it honest and refuse to glamorize toxicity.',
        impact: 'strict',
        style: 'green',
      },
      {
        id: 'B',
        label: '😐 B: I play a bit into drama but keep my real life separate.',
        impact: 'balanced',
        style: 'neutral',
      },
      {
        id: 'C',
        label: '💰 C: I lean into the chaos. It’s just content.',
        impact: 'chill',
        style: 'red',
      },
    ],
  },
  {
    id: 13,
    title: 'Truth-only day 🔦',
    description:
      "For one full day, you’re physically unable to lie. Not even small “I’m fine” lies. You have a date planned that evening.",
    question: 'What do you do with that power/curse?',
    category: 'chaos',
    options: [
      {
        id: 'A',
        label: '🗣️ A: I go on the date and just be radically honest.',
        impact: 'strict',
        style: 'green',
      },
      {
        id: 'B',
        label: '😐 B: I postpone the date. Too risky.',
        impact: 'balanced',
        style: 'neutral',
      },
      {
        id: 'C',
        label: '🤡 C: I go and treat it like a chaotic social experiment.',
        impact: 'chill',
        style: 'red',
      },
    ],
  },
  {
    id: 14,
    title: 'Partner vs. dream move 🌍',
    description:
      "You get an offer to move to your dream city for a once-in-a-lifetime job. Your partner can’t move right now, and long distance will be hard.",
    question: 'What feels most like you?',
    category: 'dilemma',
    options: [
      {
        id: 'A',
        label: '🧭 A: I go. I’ll regret not trying more than the risk.',
        impact: 'chill',
        style: 'green',
      },
      {
        id: 'B',
        label: '😐 B: I try long distance with clear check-ins and plans.',
        impact: 'balanced',
        style: 'neutral',
      },
      {
        id: 'C',
        label: '🏠 C: I stay. Relationship first, opportunities come again.',
        impact: 'strict',
        style: 'red',
      },
    ],
  },
  {
    id: 15,
    title: 'Friends’ opinion vs your gut 🧠',
    description:
      "All your friends say the person you’re seeing is “not it” for you. They’re not toxic, just…not what your friends imagined. But you feel something real.",
    question: 'What weighs more for you?',
    category: 'moral',
    options: [
      {
        id: 'A',
        label: '🫶 A: My experience. I keep dating and see for myself.',
        impact: 'chill',
        style: 'green',
      },
      {
        id: 'B',
        label: '😐 B: I slow down and watch more carefully.',
        impact: 'balanced',
        style: 'neutral',
      },
      {
        id: 'C',
        label: '👥 C: If all my people disagree, I’ll probably end it.',
        impact: 'strict',
        style: 'red',
      },
    ],
  },
];

// --- Demo profiles data ---

const DEMO_PHOTOS = [
  'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg',
  'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg',
  'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
  'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg',
  'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg',
  'https://images.pexels.com/photos/415829/pexels-photo-774909.jpeg',
];

const NAMES = ['Maya', 'Noa', 'Lior', 'Dana', 'Shira', 'Gal', 'Neta', 'Adi', 'Yael', 'Roni'];
const CITIES = ['Tel Aviv', 'Haifa', 'Jerusalem', 'Ramat Gan', 'Holon', 'Givatayim', 'Herzliya'];
const HEADLINES = [
  'Emotionally mature & honest 💚',
  'Secure, funny, and low-drama 😌',
  'Growth-oriented and reflective 🌱',
  'Respectful and calm under pressure ✨',
  'Supportive partner with their own life 💫',
  'Good listener, loves deep talks ☕️',
  'Independent but romantic when it’s real 💕',
];

const ALL_ZODIAC_SIGNS: ZodiacSign[] = [
  'Aries',
  'Taurus',
  'Gemini',
  'Cancer',
  'Leo',
  'Virgo',
  'Libra',
  'Scorpio',
  'Sagittarius',
  'Capricorn',
  'Aquarius',
  'Pisces',
];

// --- Helpers ---

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomFrom<T>(arr: T[]): T {
  return arr[randomInt(0, arr.length - 1)];
}

function shuffleArray<T>(array: T[]): T[] {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildScenarioDeck(count: number): Scenario[] {
  const shuffled = shuffleArray(SCENARIO_LIBRARY);
  return shuffled.slice(0, Math.min(count, SCENARIO_LIBRARY.length));
}

function randomRedFlags(): number[] {
  const count = randomInt(0, 3);
  const ids = RED_FLAGS.map(f => f.id);
  const chosen: number[] = [];
  while (chosen.length < count) {
    const candidate = randomFrom(ids);
    if (!chosen.includes(candidate)) {
      chosen.push(candidate);
    }
  }
  return chosen;
}

function randomGender(): DemoGender {
  return Math.random() < 0.7 ? 'woman' : 'man';
}

function createDemoProfiles(count: number): DemoProfile[] {
  const profiles: DemoProfile[] = [];
  for (let i = 0; i < count; i++) {
    const name = randomFrom(NAMES);
    const city = randomFrom(CITIES);
    const headline = randomFrom(HEADLINES);
    const age = randomInt(23, 32);
    const photoUrl = randomFrom(DEMO_PHOTOS);
    const gender = randomGender();
    const zodiac = randomFrom(ALL_ZODIAC_SIGNS);

    profiles.push({
      id: i + 1,
      name,
      age,
      city,
      gender,
      zodiac,
      greenHeadline: headline,
      redFlags: randomRedFlags(),
      photoUrl,
    });
  }
  return profiles;
}

function getRedFlagLabel(id: number): string {
  const found = RED_FLAGS.find(f => f.id === id);
  return found ? found.label : 'Unknown flag';
}

// Zodiac from birthdate
function getZodiacSign(day: number, month: number): ZodiacSign {
  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'Aries';
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'Taurus';
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'Gemini';
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'Cancer';
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'Leo';
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'Virgo';
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'Libra';
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'Scorpio';
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'Sagittarius';
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'Capricorn';
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'Aquarius';
  return 'Pisces';
}

function categoryLabel(cat: ScenarioCategory): string {
  switch (cat) {
    case 'dilemma':
      return 'Dilemma • two imperfect options';
    case 'moral':
      return 'Moral choice • integrity & values';
    case 'temptation':
      return 'Temptation • loyalty under pressure';
    case 'fairytale':
      return 'Fairytale • weird but revealing';
    case 'chaos':
      return 'Chaos choice • wild card';
    default:
      return '';
  }
}

// --- Main component ---

export default function Index() {
    const ImagePicker = require('expo-image-picker');

  const [screen, setScreen] = useState<Screen>('welcome');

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
  const [zodiacDealbreaker, setZodiacDealbreaker] = useState<ZodiacSign | null>(
    null,
  );

  // Flags
  const [dealbreakers, setDealbreakers] = useState<number[]>([]);
  const [liveable, setLiveable] = useState<number[]>([]);
  const [greenSelected, setGreenSelected] = useState<number[]>([]);

  // Scenario deck: random 8 for each run
  const [scenarioOrder] = useState<Scenario[]>(() => buildScenarioDeck(8));
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [strictScore, setStrictScore] = useState(0);
  const [balancedScore, setBalancedScore] = useState(0);
  const [chillScore, setChillScore] = useState(0);
  const [profileSummary, setProfileSummary] = useState<ProfileSummary | null>(
    null,
  );

  // Profiles
  const [profiles] = useState<DemoProfile[]>(() => createDemoProfiles(12));
  const [activeProfileIndex, setActiveProfileIndex] = useState(0);
  const [selectedProfile, setSelectedProfile] = useState<DemoProfile | null>(
    null,
  );
  const [blockedProfiles, setBlockedProfiles] = useState<number[]>([]);

  // Chats & conversations
  const [conversations, setConversations] = useState<number[]>([]);
  const [chatSessions, setChatSessions] = useState<
    Record<number, ChatMessage[]>
  >({});
  const [chatProfile, setChatProfile] = useState<DemoProfile | null>(null);
  const [chatInput, setChatInput] = useState('');
  const [isDating, setIsDating] = useState(false);
  const [datingProfile, setDatingProfile] = useState<DemoProfile | null>(null);
  // Icebreakers
  const [pendingIcebreakers, setPendingIcebreakers] = useState<
    Record<number, { questions: IcebreakerQuestion[]; currentIndex: number }>
  >({});
  const [activeIcebreakerProfile, setActiveIcebreakerProfile] =
    useState<DemoProfile | null>(null);
  // Navigation helpers
  const goToBasic = () => setScreen('basic');
  const goToGenderPref = () => setScreen('genderPref');
  const goToZodiacDealbreaker = () => setScreen('zodiacDealbreaker');
  const goToRedFlags = () => setScreen('redFlags');
  const goToGreenFlags = () => setScreen('greenFlags');
  const goToScenario = () => setScreen('scenario');
  const goToSummary = () => setScreen('summary');
  const goToWelcome = () => setScreen('welcome');
  const goToHome = () => setScreen('home');
  const goToConversations = () => setScreen('conversations');
  const goToProfileDetail = (profile: DemoProfile) => {
    setSelectedProfile(profile);
    setScreen('profileDetail');
  };
  const goToMyProfile = () => {
    if (!profileSummary) {
      alert('Finish your setup first so we can build your profile.');
      return;
    }
    setScreen('myProfile');
  };

  // Basic info continue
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

    setScreen('genderPref');
  };

  const handleGenderContinue = () => {
    if (!genderPreference) {
      alert('Please choose who you want to see.');
      return;
    }
    setScreen('zodiacDealbreaker');
  };

  // Red flags selection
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
    setScreen('greenFlags');
  };

  // Green flags selection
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
    setScreen('scenario');
  };

  // Scenarios
  const currentScenario = scenarioOrder[scenarioIndex];
  const totalScenarios = scenarioOrder.length;
  const uploadProfilePhotoToSupabase = async (): Promise<string | null> => {
    try {
      if (!profilePhotoUri) {
        // No local photo selected – nothing to upload
        return null;
      }

      // 1) Fetch the image from the local URI (Expo gives us this)
      const response = await fetch(profilePhotoUri);
      const arrayBuffer = await response.arrayBuffer();
      const bytes = new Uint8Array(arrayBuffer);

      // 2) Try to guess file extension (jpg/png/etc)
      const extMatch = profilePhotoUri.split('.').pop();
      const fileExt = extMatch && extMatch.length <= 4 ? extMatch : 'jpg';

      // 3) Create a unique file path
      const filePath = `profile-${Date.now()}.${fileExt}`;

      // 4) Upload the raw bytes to the `profile-photos` bucket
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

      // 5) Get a public URL for that file
      const { data: publicData } = supabase.storage
        .from('profile-photos')
        .getPublicUrl(uploadData?.path || filePath);

      const url = (publicData as any)?.publicUrl || null;
      if (!url) {
        console.log('Supabase public URL error:', publicData);
        return null;
      }

      return url;
    } catch (err) {
      console.log('Supabase photo upload exception:', err);
      return null;
    }
  };
  // Save profile to Supabase when scenarios are done
  const saveProfileToSupabase = async (summary: ProfileSummary) => {
    try {
      const ageNumber = age ? Number(age) : null;

      // 1) Upload photo first and get a public URL (or null if it fails)
      const photoUrl = await uploadProfilePhotoToSupabase();

      // 2) Insert everything into flags_profiles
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

    // Fire-and-forget save to Supabase (we don't block the UI)
    saveProfileToSupabase(summary);

    setScreen('summary');
  };

  // Compatibility
  const getProfileCompatibility = (profile: DemoProfile) => {
    const hasDealbreaker =
      profile.redFlags.some(id => dealbreakers.includes(id));
    const hasAnyRed = profile.redFlags.length > 0;
    const hasOnlyLiveable =
      hasAnyRed &&
      profile.redFlags.every(id => liveable.includes(id)) &&
      !hasDealbreaker;

    let statusLabel = '';
    let statusColor = '';
    let statusBg: string | undefined = undefined;
    let extraText = '';

    if (hasDealbreaker) {
      statusLabel = '🚫 Hidden (dealbreaker)';
      statusColor = '#F97373';
      statusBg = '#7F1D1D';
      const firstHit = profile.redFlags.find(id =>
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

  // Visible profiles in feed (respect dealbreakers, gender pref, zodiac, blocked)
  const visibleProfiles = profiles.filter(profile => {
    if (blockedProfiles.includes(profile.id)) return false;
    if (profile.redFlags.some(id => dealbreakers.includes(id))) return false;
    if (genderPreference === 'men' && profile.gender !== 'man') return false;
    if (genderPreference === 'women' && profile.gender !== 'woman') return false;
    if (zodiacDealbreaker && profile.zodiac === zodiacDealbreaker) return false;
    return true;
  });

  const activeProfile =
    visibleProfiles.length > 0 && activeProfileIndex < visibleProfiles.length
      ? visibleProfiles[activeProfileIndex]
      : null;

  // Chat helpers
  const tryStartChat = (profile: DemoProfile) => {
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
    setScreen('chat');
  };
  const startIcebreakerOrChat = (profile: DemoProfile) => {
    const already = conversations.includes(profile.id);

    // If we already have a chat with this person, skip icebreakers
    if (already) {
      tryStartChat(profile);
      return;
    }

    // Enforce 5-chat limit BEFORE starting icebreakers
    if (conversations.length >= 5) {
      alert('You reached 5 active chats. Unmatch someone before starting a new one.');
      return;
    }

    // Pick 2 random questions from the 20-question bank
    const shuffled = shuffleArray(ICEBREAKER_QUESTIONS);
    const questions = shuffled.slice(0, 2);

    setPendingIcebreakers(prev => ({
      ...prev,
      [profile.id]: { questions, currentIndex: 0 },
    }));
    setActiveIcebreakerProfile(profile);
    setScreen('icebreaker');
  };
  const handleStartTalking = () => {
    if (!activeProfile) return;

    // Move this profile into icebreaker flow or directly to chat
    startIcebreakerOrChat(activeProfile);

    // Move to next profile in the deck
    if (
      visibleProfiles.length > 0 &&
      activeProfileIndex < visibleProfiles.length - 1
    ) {
      setActiveProfileIndex(i => i + 1);
    }
  };
  const handleIcebreakerAnswer = (option: IcebreakerOption) => {
    if (!activeIcebreakerProfile) return;

    const profile = activeIcebreakerProfile;
    const profileId = profile.id;
    const pending = pendingIcebreakers[profileId];
    if (!pending) return;

    const { questions, currentIndex } = pending;
    const question = questions[currentIndex];
    const baseMessages = chatSessions[profileId] || [];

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
      [profileId]: [...baseMessages, ...newMessages],
    }));

    if (!isLast) {
      // Move to next question
      setPendingIcebreakers(prev => ({
        ...prev,
        [profileId]: { questions, currentIndex: currentIndex + 1 },
      }));
    } else {
      // Finish icebreaker flow
      setPendingIcebreakers(prev => {
        const copy = { ...prev };
        delete copy[profileId];
        return copy;
      });

      setConversations(prev =>
        prev.includes(profileId) ? prev : [...prev, profileId],
      );

      setChatProfile(profile);
      setActiveIcebreakerProfile(null);
      setScreen('chat');
    }
  };
  const handleSendMessage = () => {
    const text = chatInput.trim();
    if (!text || !chatProfile) return;

    const profileId = chatProfile.id;
    setChatSessions(prev => {
      const prevMessages = prev[profileId] || [];
      const newMessage: ChatMessage = {
        id: prevMessages.length + 1,
        from: 'you',
        text,
      };
      return { ...prev, [profileId]: [...prevMessages, newMessage] };
    });
    setChatInput('');
  };

  const currentMessages =
    chatProfile && chatSessions[chatProfile.id]
      ? chatSessions[chatProfile.id]
      : [];

  // Dating button
  const goToDatingMode = () => {
    if (!chatProfile) return;
    setIsDating(true);
    setDatingProfile(chatProfile);
    setScreen('datingMode');
  };

  const endDating = () => {
    setIsDating(false);
    setDatingProfile(null);
    setScreen('home');
  };

  // Unmatch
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
      setScreen('home');
    }

    if (datingProfile && datingProfile.id === profileId) {
      setIsDating(false);
      setDatingProfile(null);
    }
  };

  const showBottomNav = [
    'home',
    'myProfile',
    'conversations',
    'chat',
    'profileDetail',
    'datingMode',
  ].includes(screen);

  const renderBottomNav = () => (
    <View style={styles.bottomNav}>
      <TouchableOpacity onPress={goToHome} style={styles.bottomNavButton}>
        <Text
          style={[
            styles.bottomNavText,
            screen === 'home' && styles.bottomNavTextActive,
          ]}
        >
          Home
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={goToConversations}
        style={styles.bottomNavButton}
      >
        <Text
          style={[
            styles.bottomNavText,
            screen === 'conversations' && styles.bottomNavTextActive,
          ]}
        >
          Chats ({conversations.length}/5)
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={goToMyProfile} style={styles.bottomNavButton}>
        <Text
          style={[
            styles.bottomNavText,
            screen === 'myProfile' && styles.bottomNavTextActive,
          ]}
        >
          Profile
        </Text>
      </TouchableOpacity>
    </View>
  );

  const conversationProfiles: DemoProfile[] = conversations
    .map(id => profiles.find(p => p.id === id) || null)
    .filter(Boolean) as DemoProfile[];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {screen === 'welcome' && (
        <View style={styles.inner}>
          <Text style={styles.logo}>Flags 🚩✅</Text>
          <Text style={styles.subtitle}>
            A purple lab for red & green flags. Date by values, not just looks.
          </Text>

          <TouchableOpacity style={styles.primaryButton} onPress={goToBasic}>
            <Text style={styles.primaryButtonText}>Get started 🎮</Text>
          </TouchableOpacity>

          <Text style={styles.footerText}>
            Your choices quietly build how Flags sees you.
          </Text>
        </View>
      )}

      {screen === 'basic' && (
        <View style={styles.inner}>
          <TouchableOpacity onPress={goToWelcome} style={styles.backButton}>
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
              style={{ width: 120, height: 150, borderRadius: 8, marginTop: 10 }}
            />
          )}
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleBasicContinue}
          >
            <Text style={styles.primaryButtonText}>Continue</Text>
          </TouchableOpacity>
        </View>
      )}

      {screen === 'genderPref' && (
        <View style={styles.inner}>
          <TouchableOpacity onPress={goToBasic} style={styles.backButton}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>

          <Text style={styles.title}>Who do you want to see? ⚧️</Text>
          <Text style={styles.subtitle}>
            This only affects what shows up in your Flags feed.
          </Text>

          <View style={{ marginTop: 16, gap: 10 }}>
            <TouchableOpacity
              style={[
                styles.genderButton,
                genderPreference === 'women' && styles.genderButtonSelected,
              ]}
              onPress={() => setGenderPreference('women')}
            >
              <Text
                style={[
                  styles.genderButtonText,
                  genderPreference === 'women' && styles.genderButtonTextSelected,
                ]}
              >
                Women 💃
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.genderButton,
                genderPreference === 'men' && styles.genderButtonSelected,
              ]}
              onPress={() => setGenderPreference('men')}
            >
              <Text
                style={[
                  styles.genderButtonText,
                  genderPreference === 'men' && styles.genderButtonTextSelected,
                ]}
              >
                Men 🕺
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.genderButton,
                genderPreference === 'everyone' &&
                  styles.genderButtonSelected,
              ]}
              onPress={() => setGenderPreference('everyone')}
            >
              <Text
                style={[
                  styles.genderButtonText,
                  genderPreference === 'everyone' &&
                    styles.genderButtonTextSelected,
                ]}
              >
                Everyone 🌈
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleGenderContinue}
          >
            <Text style={styles.primaryButtonText}>
              Continue to zodiac ♈️
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {screen === 'zodiacDealbreaker' && (
        <View style={styles.inner}>
          <TouchableOpacity onPress={goToGenderPref} style={styles.backButton}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>

          <Text style={styles.title}>Any zodiac dealbreaker? 🔮</Text>
          <Text style={styles.subtitle}>
            Optional: choose one sign you never want to date. We’ll quietly hide
            them from your feed.
          </Text>

          <ScrollView
            style={{ marginTop: 12 }}
            contentContainerStyle={{ paddingBottom: 24 }}
          >
            <View style={{ gap: 8 }}>
              {ALL_ZODIAC_SIGNS.map(sign => {
                const selected = zodiacDealbreaker === sign;
                return (
                  <TouchableOpacity
                    key={sign}
                    style={[
                      styles.genderButton,
                      selected && styles.genderButtonSelected,
                    ]}
                    onPress={() =>
                      setZodiacDealbreaker(prev =>
                        prev === sign ? null : sign,
                      )
                    }
                  >
                    <Text
                      style={[
                        styles.genderButtonText,
                        selected && styles.genderButtonTextSelected,
                      ]}
                    >
                      {selected ? `🚫 ${sign} (dealbreaker)` : sign}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <TouchableOpacity
              style={[styles.genderButton, { marginTop: 12 }]}
              onPress={() => setZodiacDealbreaker(null)}
            >
              <Text style={styles.genderButtonText}>
                I’m open to all signs ✨
              </Text>
            </TouchableOpacity>
          </ScrollView>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={goToRedFlags}
          >
            <Text style={styles.primaryButtonText}>
              Continue to red flags 🚩
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {screen === 'redFlags' && (
        <View style={styles.inner}>
          <TouchableOpacity onPress={goToZodiacDealbreaker} style={styles.backButton}>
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
      )}

      {screen === 'greenFlags' && (
        <View style={styles.inner}>
          <TouchableOpacity onPress={goToZodiacDealbreaker} style={styles.backButton}>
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
      )}

      {screen === 'scenario' && currentScenario && (
        <View style={styles.inner}>
          <TouchableOpacity onPress={goToZodiacDealbreaker} style={styles.backButton}>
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
      )}

      {screen === 'summary' && profileSummary && (
        <View style={styles.inner}>
          <Text style={styles.title}>Your Flags profile vibe ✨</Text>
          <Text style={styles.subtitle}>
            This is how Flags currently sees you.
          </Text>

          <View style={styles.summaryCard}>
            <Text style={styles.summarySectionTitle}>Basics</Text>
            <Text style={styles.summaryText}>Name: {name || '—'}</Text>
            <Text style={styles.summaryText}>Age: {age || '—'}</Text>
            <Text style={styles.summaryText}>City: {city || '—'}</Text>
            {zodiacSign && (
              <Text style={styles.summaryText}>Sign: {zodiacSign}</Text>
            )}
            {zodiacDealbreaker && (
              <Text style={styles.summaryText}>
                Dealbreaker sign: {zodiacDealbreaker}
              </Text>
            )}
          </View>

          <ScrollView
            style={{ marginTop: 8 }}
            contentContainerStyle={{ paddingBottom: 24 }}
          >
            <View style={styles.summaryCard}>
              <Text style={styles.summarySectionTitle}>🚫 Dealbreakers</Text>
              {profileSummary.dealLabels.length === 0 ? (
                <Text style={styles.summaryText}>No dealbreakers selected.</Text>
              ) : (
                profileSummary.dealLabels.map(label => (
                  <Text key={label} style={styles.summaryBullet}>
                    • {label}
                  </Text>
                ))
              )}
            </View>

            <View style={styles.summaryCard}>
              <Text style={styles.summarySectionTitle}>😅 Liveable reds</Text>
              {profileSummary.liveLabels.length === 0 ? (
                <Text style={styles.summaryText}>No liveable reds selected.</Text>
              ) : (
                profileSummary.liveLabels.map(label => (
                  <Text key={label} style={styles.summaryBullet}>
                    • {label}
                  </Text>
                ))
              )}
            </View>

            <View style={styles.summaryCard}>
              <Text style={styles.summarySectionTitle}>
                💚 Must-have green flags
              </Text>
              {profileSummary.greenLabels.length === 0 ? (
                <Text style={styles.summaryText}>No green flags selected.</Text>
              ) : (
                profileSummary.greenLabels.map(label => (
                  <Text key={label} style={styles.summaryBullet}>
                    • {label}
                  </Text>
                ))
              )}
            </View>

            <View style={styles.summaryCard}>
              <Text style={styles.summarySectionTitle}>Your vibe</Text>
              <Text style={[styles.summaryText, { fontWeight: '700' }]}>
                {profileSummary.styleLabel}
              </Text>
              <Text style={[styles.summaryText, { marginTop: 4 }]}>
                {profileSummary.styleDescription}
              </Text>
            </View>
          </ScrollView>

          <TouchableOpacity style={styles.primaryButton} onPress={goToHome}>
            <Text style={styles.primaryButtonText}>Go to Flags home 🏠</Text>
          </TouchableOpacity>
        </View>
      )}
      {screen === 'icebreaker' && activeIcebreakerProfile && (
        <View style={styles.inner}>
          <TouchableOpacity onPress={goToHome} style={styles.backButton}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>

          {(() => {
            const pending = pendingIcebreakers[activeIcebreakerProfile.id];

            if (!pending) {
              return (
                <View style={{ marginTop: 80 }}>
                  <Text style={styles.subtitle}>
                    Something went off with this icebreaker. Let’s jump to chat.
                  </Text>
                  <TouchableOpacity
                    style={styles.primaryButton}
                    onPress={() => tryStartChat(activeIcebreakerProfile)}
                  >
                    <Text style={styles.primaryButtonText}>Go to chat</Text>
                  </TouchableOpacity>
                </View>
              );
            }

            const { questions, currentIndex } = pending;
            const question = questions[currentIndex];

            return (
              <View style={{ marginTop: 48 }}>
                <Text style={styles.title}>
                  Warm-up with {activeIcebreakerProfile.name} 💬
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
            );
          })()}
        </View>
      )}
      {screen === 'home' && (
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
      )}

      {screen === 'profileDetail' && selectedProfile && (
        <View style={styles.inner}>
          <TouchableOpacity onPress={goToHome} style={styles.backButton}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>

          <View style={{ alignItems: 'center', marginTop: 40 }}>
            <Image
              source={{ uri: selectedProfile.photoUrl }}
              style={[styles.profilePhoto, { marginBottom: 8 }]}
            />
            <Text style={[styles.profileName, { marginTop: 4 }]}>
              {selectedProfile.name}, {selectedProfile.age}
            </Text>
            <Text style={styles.profileCity}>{selectedProfile.city}</Text>
            <Text style={styles.profileCity}>
              Sign: {selectedProfile.zodiac}
            </Text>
          </View>

          <View style={[styles.summaryCard, { marginTop: 16 }]}>
            <Text style={styles.summarySectionTitle}>Headline</Text>
            <Text style={styles.summaryText}>
              {selectedProfile.greenHeadline}
            </Text>
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.summarySectionTitle}>
              Compatibility with your flags
            </Text>
            {(() => {
              const { statusLabel, statusColor, statusBg, extraText } =
                getProfileCompatibility(selectedProfile);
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
            {selectedProfile.redFlags.length === 0 ? (
              <Text style={styles.summaryText}>None we know of yet.</Text>
            ) : (
              selectedProfile.redFlags.map(id => (
                <Text key={id} style={styles.summaryBullet}>
                  • {getRedFlagLabel(id)}
                </Text>
              ))
            )}
          </View>

          <TouchableOpacity
            style={styles.primaryButton}
             onPress={() => startIcebreakerOrChat(selectedProfile)}
          >
            <Text style={styles.primaryButtonText}>Start chat 💬</Text>
          </TouchableOpacity>
        </View>
      )}

      {screen === 'myProfile' && profileSummary && (
        <View style={styles.inner}>
          <TouchableOpacity onPress={goToHome} style={styles.backButton}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>

          <Text style={styles.title}>Your profile on Flags 👤</Text>
          <Text style={styles.subtitle}>
            This is how we currently “understand” your values.
          </Text>

          <View style={styles.summaryCard}>
            <Text style={styles.summarySectionTitle}>Basics</Text>
            <Text style={styles.summaryText}>Name: {name || '—'}</Text>
            <Text style={styles.summaryText}>Age: {age || '—'}</Text>
            <Text style={styles.summaryText}>City: {city || '—'}</Text>
            {zodiacSign && (
              <Text style={styles.summaryText}>Sign: {zodiacSign}</Text>
            )}
            {zodiacDealbreaker && (
              <Text style={styles.summaryText}>
                You never want to date: {zodiacDealbreaker}
              </Text>
            )}
            <Text style={styles.summaryText}>
              Preference:{' '}
              {genderPreference === 'women'
                ? 'Women'
                : genderPreference === 'men'
                ? 'Men'
                : genderPreference === 'everyone'
                ? 'Everyone'
                : 'Not set'}
            </Text>
          </View>

          <ScrollView
            style={{ marginTop: 8 }}
            contentContainerStyle={{ paddingBottom: 24 }}
          >
            <View style={styles.summaryCard}>
              <Text style={styles.summarySectionTitle}>Your vibe</Text>
              <Text style={[styles.summaryText, { fontWeight: '700' }]}>
                {profileSummary.styleLabel}
              </Text>
              <Text style={[styles.summaryText, { marginTop: 4 }]}>
                {profileSummary.styleDescription}
              </Text>
            </View>

            <View style={styles.summaryCard}>
              <Text style={styles.summarySectionTitle}>🚫 Dealbreakers</Text>
              {profileSummary.dealLabels.length === 0 ? (
                <Text style={styles.summaryText}>None selected.</Text>
              ) : (
                profileSummary.dealLabels.map(label => (
                  <Text key={label} style={styles.summaryBullet}>
                    • {label}
                  </Text>
                ))
              )}
            </View>

            <View style={styles.summaryCard}>
              <Text style={styles.summarySectionTitle}>
                😅 Reds you can live with
              </Text>
              {profileSummary.liveLabels.length === 0 ? (
                <Text style={styles.summaryText}>None selected.</Text>
              ) : (
                profileSummary.liveLabels.map(label => (
                  <Text key={label} style={styles.summaryBullet}>
                    • {label}
                  </Text>
                ))
              )}
            </View>

            <View style={styles.summaryCard}>
              <Text style={styles.summarySectionTitle}>
                💚 Must-have green flags
              </Text>
              {profileSummary.greenLabels.length === 0 ? (
                <Text style={styles.summaryText}>None selected.</Text>
              ) : (
                profileSummary.greenLabels.map(label => (
                  <Text key={label} style={styles.summaryBullet}>
                    • {label}
                  </Text>
                ))
              )}
            </View>
          </ScrollView>
        </View>
      )}

      {screen === 'conversations' && (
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
      )}

      {screen === 'chat' && chatProfile && (
        <View style={styles.inner}>
          <View style={{ marginTop: 24, marginBottom: 8 }}>
            <Text style={styles.title}>Chat with {chatProfile.name}</Text>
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
      )}

      {screen === 'datingMode' && datingProfile && (
        <View style={styles.inner}>
          <Text style={styles.title}>You’re officially dating ❤️</Text>
          <Text style={styles.subtitle}>
            You told Flags you’re dating {datingProfile.name}. From here, we
            mostly get out of the way and let your story happen offline.
          </Text>

          <View style={styles.summaryCard}>
            <Text style={styles.summarySectionTitle}>Your match</Text>
            <Text style={styles.summaryText}>
              {datingProfile.name}, {datingProfile.age} – {datingProfile.city}
            </Text>
            <Text style={[styles.summaryText, { marginTop: 4 }]}>
              {datingProfile.greenHeadline}
            </Text>
          </View>

          <Text style={[styles.footerText, { marginTop: 8 }]}>
            In a future version, Flags could send you small check-ins like “hope
            your date went well 💫” instead of more profiles.
          </Text>

          <TouchableOpacity style={styles.primaryButton} onPress={goToHome}>
            <Text style={styles.primaryButtonText}>Go to Flags home 🏠</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.primaryButton, { backgroundColor: '#4B5563' }]}
            onPress={endDating}
          >
            <Text style={styles.primaryButtonText}>
              I’m back on Flags (debug)
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {showBottomNav && renderBottomNav()}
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
    paddingBottom: 80,
  },
  logo: {
    fontSize: 32,
    fontWeight: '800',
    color: '#C4B5FD',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#E5E7EB',
    marginBottom: 24,
  },
  primaryButton: {
    backgroundColor: '#7C3AED',
    paddingVertical: 14,
    borderRadius: 999,
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 16,
  },
  primaryButtonDisabled: {
    opacity: 0.5,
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
    marginTop: 32,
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
  genderButton: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#4C1D95',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#111827',
  },
  genderButtonSelected: {
    backgroundColor: '#7C3AED',
    borderColor: '#C4B5FD',
  },
  genderButtonText: {
    fontSize: 15,
    color: '#E5E7EB',
    textAlign: 'center',
  },
  genderButtonTextSelected: {
    fontWeight: '700',
    color: '#F9FAFB',
  },
  bottomNav: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#312E81',
    backgroundColor: '#111827',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  bottomNavButton: {
    flex: 1,
    alignItems: 'center',
  },
  bottomNavText: {
    fontSize: 13,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  bottomNavTextActive: {
    color: '#C4B5FD',
    fontWeight: '700',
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