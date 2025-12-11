export type Screen =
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

export type RedFlag = {
  id: number;
  label: string;
};

export type GreenFlag = {
  id: number;
  label: string;
};

export type ScenarioOptionImpact = 'strict' | 'balanced' | 'chill';

export type ScenarioOption = {
  id: 'A' | 'B' | 'C';
  label: string;
  impact: ScenarioOptionImpact;
  style: 'red' | 'neutral' | 'green';
};

export type ScenarioCategory = 'dilemma' | 'moral' | 'temptation' | 'fairytale' | 'chaos';

export type Scenario = {
  id: number;
  title: string;
  description: string;
  question: string;
  category: ScenarioCategory;
  options: ScenarioOption[];
};

export type ProfileSummary = {
  styleLabel: string;
  styleDescription: string;
  dealLabels: string[];
  liveLabels: string[];
  greenLabels: string[];
};

export type DemoGender = 'woman' | 'man';

export type ZodiacSign =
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

export type DemoProfile = {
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

export type ChatMessage = {
  id: number;
  from: 'you' | 'them';
  text: string;
};
export type IcebreakerOption = {
  id: 'A' | 'B' | 'C';
  label: string;
};

export type IcebreakerQuestion = {
  id: number;
  prompt: string;
  options: IcebreakerOption[];
};
export type GenderPreference = 'women' | 'men' | 'everyone' | '';

// --- Flags data ---

export const RED_FLAGS: RedFlag[] = [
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

export const GREEN_FLAGS: GreenFlag[] = [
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

export const ICEBREAKER_QUESTIONS: IcebreakerQuestion[] = [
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

export const SCENARIO_LIBRARY: Scenario[] = [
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

export const DEMO_PHOTOS = [
  'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg',
  'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg',
  'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
  'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg',
  'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg',
  'https://images.pexels.com/photos/415829/pexels-photo-774909.jpeg',
];

export const NAMES = ['Maya', 'Noa', 'Lior', 'Dana', 'Shira', 'Gal', 'Neta', 'Adi', 'Yael', 'Roni'];
export const CITIES = ['Tel Aviv', 'Haifa', 'Jerusalem', 'Ramat Gan', 'Holon', 'Givatayim', 'Herzliya'];
export const HEADLINES = [
  'Emotionally mature & honest 💚',
  'Secure, funny, and low-drama 😌',
  'Growth-oriented and reflective 🌱',
  'Respectful and calm under pressure ✨',
  'Supportive partner with their own life 💫',
  'Good listener, loves deep talks ☕️',
  'Independent but romantic when it’s real 💕',
];

export const ALL_ZODIAC_SIGNS: ZodiacSign[] = [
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

export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function randomFrom<T>(arr: T[]): T {
  return arr[randomInt(0, arr.length - 1)];
}

export function shuffleArray<T>(array: T[]): T[] {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildScenarioDeck(count: number): Scenario[] {
  const shuffled = shuffleArray(SCENARIO_LIBRARY);
  return shuffled.slice(0, Math.min(count, SCENARIO_LIBRARY.length));
}

export function randomRedFlags(): number[] {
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

export function randomGender(): DemoGender {
  return Math.random() < 0.7 ? 'woman' : 'man';
}

export function createDemoProfiles(count: number): DemoProfile[] {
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

export function getRedFlagLabel(id: number): string {
  const found = RED_FLAGS.find(f => f.id === id);
  return found ? found.label : 'Unknown flag';
}

// Zodiac from birthdate
export function getZodiacSign(day: number, month: number): ZodiacSign {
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

export function categoryLabel(cat: ScenarioCategory): string {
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
