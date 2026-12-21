// Approved Dec 14 case-study copy, reconciled against src/appsData.js.
// Store links and platforms are read from the catalog so they stay in sync.
// Gujarati and Bengali Shikho are listed on iOS and Android.
// Desh Dash uses only facts already published in appsData.js / PR #13.

const CASE_STUDY_COPY = {
  tithi: {
    tagline: 'Hindu calendar, vrat and muhurat',
    idea: 'Hindus living outside India, and families who keep vrats, need tithi, festival and fasting dates worked out for their own city and sunrise, not copied from an Indian calendar. Tithi set out to put a full panchang, vrat guides and reminders in one place that works offline.',
    built: 'A Hindu calendar and vrat guide that calculates the panchang for the user\'s chosen city and time zone, anywhere in the world. One product across the web, iPhone and Android.',
    features: [
      'Daily panchang: tithi, nakshatra, yoga and karana with the exact times they change, plus sunrise, sunset, moonrise and moon phase',
      'Hindu month and paksha in Amanta or Purnimanta style; muhurat times including Abhijit muhurat, Brahma muhurta and Rahu kaal',
      'Ekadashi dates with parana time, and festivals such as Navratri, Karva Chauth, Janmashtami, Diwali, Holi and Chhath',
      'Step-by-step fasting guides with puja steps to tick off, and mantras in Devanagari with transliteration (the App Store lists 19 guides)',
      'Vivah muhurat: auspicious wedding dates and time windows for each month',
      'Reminders for the vrats you follow, and personal dates saved by Hindu tithi or English date',
      'No account, no ads, no tracking; works with no internet connection',
    ],
  },
  drishti: {
    tagline: 'Kundli, dasha, panchang and an AI astrologer',
    idea: 'Vedic astrology apps often bury the chart under jargon or push paid consultations. The idea behind Drishti was a calm companion that explains a person\'s birth chart, life periods and day in plain words, in English or Hindi.',
    built: 'A Vedic astrology app with birth charts, a dasha timeline, daily horoscope and panchang, kundli matching, and an AI astrologer called Ask Acharya that answers one personal question at a time.',
    features: [
      'D1 and D9 charts in North or South Indian style, with retrograde planets marked',
      'Tap any planet, house, yoga or dosha to read a clear explanation',
      'Mahadasha and sub-period timeline showing the current period and what comes next',
      'Daily horoscope for the Moon sign, and the day\'s panchang',
      'Guna milan (kundli matching) between two people, free',
      'Ask Acharya: an AI astrologer answering a personal question for $0.99, charged only when the answer starts',
      'The App Store version adds a downloadable Kundli PDF, saved charts for family, a daily Bhagavad Gita verse, and chat or voice calls with independent live astrologers',
      'English and Hindi, light and dark mode, no login needed',
    ],
  },
  'vedic-math': {
    tagline: 'Mental math lessons, quizzes and challenges',
    idea: 'Vedic Math is a set of 16 ancient Indian sutras for fast mental calculation, but it is usually taught from books. The goal was an interactive app that teaches each sutra step by step and then lets learners practise it.',
    built: 'A learning app with lessons, worked examples, a quiz for every sutra, and timed challenges, with progress tracking.',
    features: [
      'All 16 Vedic Math sutras with step-by-step explanations and worked examples',
      'An interactive quiz for each sutra, and visual step-by-step diagrams',
      'Timed Challenge mode; the App Store version also lists Easy, Medium and Hard quiz tiers, mixed review and a Survival mode',
      'XP, badges and progress tracking across all 16 sutras',
      'First 3 sutras free; all 16 unlocked with a one-time purchase of $2.99; no ads, no subscriptions',
    ],
  },
  parking: {
    tagline: 'Parking help for drivers',
    idea: 'Finding a legal place to park, and finding the car again afterwards, is a daily frustration for drivers. This product tackles it with a simple, no-account utility on both platforms.',
    built: 'A parking utility published as Parking Radar on Android, focused on finding free and public parking nearby, and as ParkingMagic on iPhone, focused on saving your spot and walking back to it, with parking search and a sign scanner.',
    platformLabel: 'iOS (ParkingMagic), Android (Parking Radar)',
    features: [
      'Android (Parking Radar): nearby free and public parking on an interactive map using GPS, one-tap directions, no sign-up',
      'iOS (ParkingMagic): one tap saves your exact spot, with an optional photo, note or meter timer',
      'iOS: a live arrow and distance guide you back to the car, using the phone\'s barometer to work out the floor in multi-level garages',
      'iOS: search a 1 km radius for nearby garages and lots, and scan a parking sign with the camera to read its rules',
    ],
  },
  vedagyan: {
    tagline: 'Learn the Vedas in Hindi and English',
    idea: 'The Vedas and Upanishads can feel hard to approach for beginners. VedaGyan starts from the questions people actually ask, such as who am I and what is the purpose of life, and answers them in simple language.',
    built: 'An iPhone learning app covering the four Vedas, six principal Upanishads, the Mahavakyas, rishis, deities and a Vedic timeline.',
    features: [
      'Start with your question: tap a question and read the Vedic answer in simple Hindi or English',
      'All 4 Vedas explained, and 6 principal Upanishads, each with Story, Lessons, Verse and Notes tabs',
      '4 Mahavakyas and a 7-day beginner challenge',
      'Vedic quiz of 10 random questions from a pool of 100+',
      'Daily verse, bookmarks, personal notes, progress tracker, adjustable font size, and sharing mantras on WhatsApp',
      'Hindi and English toggle; free, with no ads and no in-app purchases',
    ],
  },
  'punjabi-sikho': {
    tagline: 'Real, everyday spoken Punjabi',
    idea: 'Learners who want to talk with Punjabi-speaking family need everyday phrases, not grammar drills. Sikho teaches Punjabi the way people actually talk.',
    built: 'An iPhone app teaching everyday Punjabi phrases through listening and speaking, with every phrase spelled in English letters and paired with audio.',
    features: [
      'Greetings, family words, numbers, days, food, getting around, and festival greetings for Vaisakhi, Lohri and Diwali',
      'Listen at normal or slow speed, and practise by picking the right meaning or reply',
      '"Now you say it": record yourself and compare with the model voice',
      'Gurmukhi script is optional; streaks, XP and lessons that unlock in order',
    ],
  },
  'gujarati-shikho': {
    tagline: 'Speaking-first Gujarati lessons',
    idea: 'Many people want to speak Gujarati with family but are put off by starting with a new script. Shikho takes a speaking-first route: listening, understanding and speaking.',
    built: 'An app for beginners that teaches spoken Gujarati without requiring learners to read or write the script. Live on iPhone and Android.',
    features: [
      'Listen to Gujarati and understand what it means',
      'Practice saying it out loud from the very first lesson',
      'Build everyday words and phrases step by step',
      'No prior Gujarati or script knowledge required; free to download and use',
    ],
  },
  'bengali-shikho': {
    tagline: 'Everyday spoken Bengali',
    idea: 'Bengali learners often want to greet people, talk about family and order food, not memorise an alphabet first. Bengali Shikho starts with speaking.',
    built: 'An app of short listening-and-speaking lessons in everyday Bengali. Live on iPhone and Android.',
    features: [
      '25 bite-sized lessons across four levels: First Conversations, Family, Daily Life, and Festivals and Fun',
      'Every phrase spoken in natural Bengali at normal and slower speeds',
      '"Now you say it" recording practice, and checkpoints to review',
      'Bengali script hidden by default, and can be turned on',
      'No account needed; progress stays on the device',
    ],
  },
  'tamil-shikho': {
    tagline: 'Speak and understand Tamil',
    idea: 'Tamil Shikho helps people reconnect with family or prepare for a trip to Tamil Nadu by learning to speak and understand Tamil without first reading the script.',
    built: 'An iPhone app with short, practical lessons that start with listening and move into speaking practice.',
    features: [
      '25 lessons across four levels: first conversations, family, daily life, and festivals and fun',
      'Practice: pick the right meaning, pick the right reply, and "Now you say it" recording compared with a native voice',
      'Normal and slow audio for every phrase',
      'Streaks and checkpoints to track progress',
    ],
  },
  'telugu-shikho': {
    tagline: 'Speak Telugu the easy way',
    idea: 'Most people learning Telugu want to talk to family, order food or get through a trip. Telugu Shikho is built around real spoken Telugu and skips the script at first.',
    built: 'An iPhone app of listening-and-repeating lessons covering greetings, family, daily life and festivals such as Ugadi, Sankranti and Bathukamma.',
    features: [
      '25 short lessons across four levels: First Conversations, Family, Daily Life, and Festivals & Fun',
      'Native audio at normal and slow speed, with phrases spelled in English letters',
      'Speaking practice with your own microphone',
      'Streaks and progress tracking; works offline once installed; no ads, no account, no data collected',
    ],
  },
  morseshikho: {
    tagline: 'Learn Morse code by ear',
    idea: 'Radio operators learn Morse code by sound, not by memorising dots and dashes on a chart. MorseShikho teaches it the same way.',
    built: 'An iPhone app that teaches Morse by ear using the Koch method, with daily practice and an on-screen telegraph key.',
    features: [
      'Start with two letters at real speed; score 90% on a drill to unlock the next, building to all 26 letters, 10 numbers and common punctuation',
      'Daily session of about five minutes, with a daily goal, weekly view and streaks',
      'Tap and hold an on-screen key to send Morse, decoded in real time',
      'Practice modes, a tap-to-hear reference chart, a text and Morse translator, and a "Needs work" list of weakest letters',
      'Adjustable speed, spacing, tone pitch and volume; a signal lamp flashes with every tone; plays on silent',
      'No account, no ads, no internet needed',
    ],
  },
  masalamayhem: {
    tagline: 'Match-3 spice puzzle on the ghats of Varanasi',
    idea: 'Match-3 games are everywhere, but few carry an Indian setting. Masala Mayhem gives the genre an Indian kitchen twist, set on the ghats of Varanasi.',
    built: 'A colourful match-3 puzzle game where players swap spices to complete dishes and travel from Assi Ghat to the evening Ganga Aarti at Dashashwamedh.',
    features: [
      'Match paan leaves, saffron, cardamom, fennel, rose petals and red chillies',
      '12 hand-crafted levels along the river, with 3-star ratings',
      'Ghat challenges: light diyas, untie marigold garlands, crack clay kulhads, and ride the Ganga current',
      'Spice powers: Mortar & Pestle, Rolling Pin and Tadka Burst, plus Rolling Pin, Whisk and Saffron Drop boosters',
      'Daily Masala, a daily streak with a 7-day reward, and optional reminders (Google Play listing)',
      'Unlocks a Banarasi Malaiyo recipe card when the region is finished; plays offline',
    ],
  },
  kolamlogic: {
    tagline: 'One-line kolam puzzles',
    idea: 'Kolam, the line drawings made at doorsteps across South India, is built on a simple rule that makes a natural puzzle: one unbroken line through every dot.',
    built: 'A calm puzzle game where players connect every dot in one unbroken line, and the finished path blooms into a kolam. Live on Google Play since December 12, 2026.',
    features: [
      '600 levels across 15 worlds, from a 2×2 board to 8×8 designs',
      'Blocked dots, golden hints, numbered waypoints, and gentle and strict timers in later worlds',
      'A new Today puzzle every day that gets harder through the week, with results you can share',
      'Streaks for solving a level or the daily puzzle, and practice boards',
      'A short "Did you know?" kolam fact each time the app opens',
      'No sign-up; progress stays on the phone',
    ],
  },
  deshdash: {
    tagline: 'Endless runner across India',
    idea: 'A game built around travelling India: dash through historic destinations, collect travel items and fill a passport.',
    built: 'An Android endless runner across India. Players dash through 12 historic destinations, collect travel items and fill a passport. English and Hindi, offline, no ads.',
    features: [
      'Endless runner across India',
      'Dash through 12 historic destinations',
      'Collect travel items and fill a passport',
      'English and Hindi',
      'Offline, with no ads',
    ],
  },
  mathquest: {
    tagline: 'Story-based math for kids 6 to 10',
    idea: 'Arithmetic practice can feel like flashcards to young children. MathQuest Adventure wraps addition, subtraction, multiplication and division in a story so practice feels like a game.',
    built: 'A story-driven math adventure for kids aged 6 to 10, with 8 chapters and friendly wizard math battles.',
    features: [
      '8 chapters of progressively harder content covering addition, subtraction, multiplication and division',
      'Wizard Battle System: kids defeat friendly math wizards by solving problems correctly',
      'Professor Monkey, a guide who cheers kids on and explains tricky concepts',
      'English, Spanish or Hindi',
      'No account or personal information required to play',
      'Optional one-time MathQuest Premium unlock ($1.99) that removes ads and unlocks all chapters',
    ],
  },
  disha: {
    tagline: 'Check a home\'s Vaastu with a live compass',
    idea: 'People planning, buying or moving into a home often want to know how it lines up with traditional Vaastu principles, but that usually means booking an expert. Disha turns the phone\'s compass into a guided Vaastu check.',
    built: 'An Android app where the user stands at the main door, locks the direction with the built-in compass, answers simple questions about where each room sits, and gets a verdict, a score and practical remedies.',
    features: [
      'Live Vaastu compass with direction lock',
      'Free: 6 key checks (house facing, main door, kitchen, master bedroom, pooja room, living room), a verdict and first remedy for each, a preview score and a shareable result card',
      'Premium: all 34 Vaastu checks, every remedy, a full home score with room-by-room scores, a downloadable PDF Home Report, and saved homes to compare',
      'English and Hindi',
      'No account needed; homes stay on the phone, and location is used only on the device to improve compass accuracy',
    ],
  },
};

export function platformsForApp(app, copy) {
  if (copy?.platformLabel) return copy.platformLabel;
  const parts = [];
  if (app.webLink) parts.push('Web');
  if (app.appStoreLink) parts.push('iOS');
  if (app.playStoreLink) parts.push('Android');
  return parts.join(', ');
}

export function linksForApp(app) {
  const links = [];
  if (app.webLink) links.push({ kind: 'web', label: 'Web', href: app.webLink });
  if (app.appStoreLink) {
    links.push({
      kind: 'ios',
      label: app.id === 'parking' ? 'App Store (ParkingMagic)' : 'App Store',
      href: app.appStoreLink,
    });
  }
  if (app.playStoreLink) {
    links.push({
      kind: 'android',
      label: app.id === 'parking' ? 'Google Play (Parking Radar)' : 'Google Play',
      href: app.playStoreLink,
    });
  }
  return links;
}

export function buildCaseStudies(apps) {
  return apps
    .map((app) => {
      const copy = CASE_STUDY_COPY[app.id];
      if (!copy) return null;
      return {
        appId: app.id,
        name: app.name,
        iconUrl: app.iconUrl,
        category: app.category,
        tagline: copy.tagline,
        idea: copy.idea,
        built: copy.built,
        features: copy.features,
        platforms: platformsForApp(app, copy),
        links: linksForApp(app),
      };
    })
    .filter(Boolean);
}

export default CASE_STUDY_COPY;
