export interface SportsStoryItem {
  id: string;
  minute: string; // Used for minute or timestamp (e.g. "87'" or "14:48")
  type: 'goal' | 'card-red' | 'card-yellow' | 'var' | 'touchdown' | 'field-goal' | 'interception' | 'strike' | 'defense' | 'naval' | 'briefing' | 'alert';
  headline: string;
  subtext: string;
  lastName: string; // Player last name or tactical source (e.g. "CENTCOM")
  team: string; // Team code or source (e.g. "ARG", "SEA", "USAF")
  timeAgo: string;
  clipImage: string;
  videoUrl?: string;
  likes: string;
  comments: string;
}

export interface SportsEventData {
  id: 'fifa-world-cup' | 'super-bowl-lx' | 'operation-epic-fury';
  eventType: 'sports' | 'news';
  title: string;
  subtitle: string;
  venue: string;
  logoUrl: string;
  themeStyle: {
    accentColor: string;
    borderColor: string;
    glowColor: string;
    badgeBg: string;
    ctaGradient: string;
    ctaTextColor: string;
  };
  homeTeam?: {
    code: string;
    name: string;
    score: number;
    flagOrLogo: string;
    odds: string;
  };
  awayTeam?: {
    code: string;
    name: string;
    score: number;
    flagOrLogo: string;
    odds: string;
  };
  oddsLabel?: string;
  oddsDetails?: string;
  oddsPercentage?: string;
  timeDisplay: string;
  ctaTimeLabel: string;
  bettingUrl?: string;
  externalCoverageUrl: string;
  stories: SportsStoryItem[];
}

export const FIFA_WORLD_CUP_EVENT: SportsEventData = {
  id: 'fifa-world-cup',
  eventType: 'sports',
  title: 'FIFA WORLD CUP 26',
  subtitle: 'FINAL',
  venue: 'MetLife Stadium, New Jersey',
  logoUrl: 'https://banner2.cleanpng.com/lnd/20241221/ih/b6374593827ace8ba25d0770708f34.webp',
  themeStyle: {
    accentColor: '#fbbf24',
    borderColor: 'rgba(251, 191, 36, 0.95)',
    glowColor: 'rgba(251, 191, 36, 0.35)',
    badgeBg: 'linear-gradient(135deg, #78350f 0%, #b45309 50%, #fbbf24 100%)',
    ctaGradient: 'from-amber-400 via-yellow-400 to-amber-300',
    ctaTextColor: '#000000'
  },
  homeTeam: {
    code: 'ARG',
    name: 'Argentina',
    score: 4,
    flagOrLogo: '🇦🇷',
    odds: '1.46'
  },
  awayTeam: {
    code: 'ESP',
    name: 'Spain',
    score: 1,
    flagOrLogo: '🇪🇸',
    odds: '5.50'
  },
  oddsLabel: 'FINAL ODDS',
  oddsDetails: 'ARG: 1.46  |  ESP: 5.50',
  oddsPercentage: '68% Win (ARG)',
  timeDisplay: "89'",
  ctaTimeLabel: "WATCH LIVE (89') ▶",
  bettingUrl: 'https://www.bet365.com/',
  externalCoverageUrl: 'https://edition.cnn.com/sport/fifa-world-cup',
  stories: [
    {
      id: 'fwc-1',
      minute: "87'",
      type: 'card-red',
      headline: 'RED CARD FOR ENZO! ARGENTINA DOWN TO 10 MEN',
      subtext: 'Tactical stoppage foul in the 87th minute results in a second booking from referee Marciniak.',
      lastName: 'Fernández',
      team: 'ARG',
      timeAgo: '1m ago',
      clipImage: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=1080&auto=format&fit=crop&q=80',
      likes: '12M',
      comments: '3.2K'
    },
    {
      id: 'fwc-2',
      minute: "76'",
      type: 'goal',
      headline: 'MESSI DOES IT AGAIN: WORLD CUP HAT-TRICK',
      subtext: 'A magnificent 25-yard curling effort into the top right corner seals a historic performance.',
      lastName: 'Messi',
      team: 'ARG',
      timeAgo: '12m ago',
      clipImage: 'https://images.unsplash.com/photo-1779142167152-f43f28309758?w=1080&auto=format&fit=crop&q=80',
      videoUrl: '/videos/wc_goal_1.webm',
      likes: '28M',
      comments: '44K'
    },
    {
      id: 'fwc-3',
      minute: "64'",
      type: 'card-yellow',
      headline: 'TACTICAL FOUL: YELLOW CARD FOR GAVI',
      subtext: 'Aggressive slide tackle in midfield breaking a dangerous Argentinian counter-attack.',
      lastName: 'Gavi',
      team: 'ESP',
      timeAgo: '24m ago',
      clipImage: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1080&auto=format&fit=crop&q=80',
      likes: '4.8M',
      comments: '1.1K'
    },
    {
      id: 'fwc-4',
      minute: "47'",
      type: 'var',
      headline: 'VAR REVIEW CONFIRMED: GOAL STANDS',
      subtext: 'Offside check cleared by semi-automated system. Álvarez finish stands as called on field.',
      lastName: 'Álvarez',
      team: 'ARG',
      timeAgo: '41m ago',
      clipImage: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=1080&auto=format&fit=crop&q=80',
      likes: '9.2M',
      comments: '2.4K'
    },
    {
      id: 'fwc-5',
      minute: "29'",
      type: 'goal',
      headline: 'SOLO EQUALIZER: YAMAL STRIKES FOR SPAIN',
      subtext: 'Brilliant solo run cutting inside past three defenders followed by a low driven strike.',
      lastName: 'Yamal',
      team: 'ESP',
      timeAgo: '59m ago',
      clipImage: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=1080&auto=format&fit=crop&q=80',
      videoUrl: '/videos/wc_penalty_2.webm',
      likes: '15M',
      comments: '6.7K'
    },
    {
      id: 'fwc-6',
      minute: "21'",
      type: 'card-yellow',
      headline: 'DE PAUL BOOKED AFTER BITING MIDFIELD CHALLENGE',
      subtext: 'Rodrigo De Paul receives tactical caution breaking up a dangerous Spanish counter.',
      lastName: 'De Paul',
      team: 'ARG',
      timeAgo: '1h 8m ago',
      clipImage: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1080&auto=format&fit=crop&q=80',
      likes: '5.1M',
      comments: '1.4K'
    },
    {
      id: 'fwc-7',
      minute: "14'",
      type: 'goal',
      headline: 'COOL AS ICE: MESSI PENALTY BREAKS DEADLOCK',
      subtext: 'Messi slots calmly into the bottom left corner sending Simón the wrong way.',
      lastName: 'Messi',
      team: 'ARG',
      timeAgo: '1h 15m ago',
      clipImage: 'https://images.unsplash.com/photo-1779142167152-f43f28309758?w=1080&auto=format&fit=crop&q=80',
      likes: '22M',
      comments: '38K'
    },
    {
      id: 'fwc-8',
      minute: "4'",
      type: 'defense',
      headline: 'MARTÍNEZ CLUTCH SAVE DENIES EARLY OPENER',
      subtext: 'Emiliano Martínez makes sprawling fingertip save to deny Nico Williams 1-on-1.',
      lastName: 'Martínez',
      team: 'ARG',
      timeAgo: '1h 25m ago',
      clipImage: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=1080&auto=format&fit=crop&q=80',
      likes: '11M',
      comments: '9.8K'
    }
  ]
};

export const SUPER_BOWL_LX_EVENT: SportsEventData = {
  id: 'super-bowl-lx',
  eventType: 'sports',
  title: 'SUPER BOWL LX',
  subtitle: 'SEATTLE vs NEW ENGLAND',
  venue: "Levi's Stadium, Santa Clara, CA",
  logoUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzV1XDCGgoxc8U94NfYUetA3jEd0VSb4wBKHeQKMKDiKPn4u8C_viYpcM&s=10',
  themeStyle: {
    accentColor: '#38bdf8',
    borderColor: 'rgba(203, 213, 225, 0.95)',
    glowColor: 'rgba(56, 189, 248, 0.35)',
    badgeBg: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #475569 100%)',
    ctaGradient: 'from-sky-400 via-cyan-300 to-blue-500',
    ctaTextColor: '#020617'
  },
  homeTeam: {
    code: 'SEA',
    name: 'Seahawks',
    score: 29,
    flagOrLogo: '🦅',
    odds: '1.38'
  },
  awayTeam: {
    code: 'NE',
    name: 'Patriots',
    score: 13,
    flagOrLogo: '🏈',
    odds: '3.25'
  },
  oddsLabel: 'SPREAD & MONEYLINE',
  oddsDetails: 'SEA: 1.38  |  NE: 3.25',
  oddsPercentage: '72% Win (SEA)',
  timeDisplay: 'Q4 2:15',
  ctaTimeLabel: 'WATCH LIVE (Q4 2:15) ▶',
  bettingUrl: 'https://www.bet365.com/',
  externalCoverageUrl: 'https://www.espn.co.uk/nfl/game/_/gameId/401772988/seahawks-patriots',
  stories: [
    {
      id: 'sb-1',
      minute: 'Q4 2:15',
      type: 'touchdown',
      headline: 'LATE-GAME HEROICS: WALKER III TOUCHDOWN SEALS TITLE',
      subtext: 'Kenneth Walker breaks three tackles for a 22-yard touchdown run to make it 29-13 in Santa Clara.',
      lastName: 'Walker III',
      team: 'SEA',
      timeAgo: '2m ago',
      clipImage: 'https://images.unsplash.com/photo-1620397629667-6e4ed81766a4?w=1080&auto=format&fit=crop&q=80',
      videoUrl: '/videos/sb_touchdown_1.webm',
      likes: '8.4M',
      comments: '19.2K'
    },
    {
      id: 'sb-2',
      minute: 'Q3 6:40',
      type: 'touchdown',
      headline: 'GENO SMITH 38-YARD LASER TO METCALF IN END ZONE',
      subtext: 'Metcalf elevates over double coverage for a spectacular contested catch touchdown.',
      lastName: 'Metcalf',
      team: 'SEA',
      timeAgo: '18m ago',
      clipImage: 'https://images.unsplash.com/photo-1489358921548-9b3f69a1eb4a?w=1080&auto=format&fit=crop&q=80',
      videoUrl: '/videos/sb_stadium_2.webm',
      likes: '14M',
      comments: '31K'
    },
    {
      id: 'sb-3',
      minute: 'Q2 0:04',
      type: 'field-goal',
      headline: 'MYERS DRILLS 52-YARD FIELD GOAL BEFORE THE HALF',
      subtext: 'Jason Myers nails a pressure kick with four seconds remaining on the clock.',
      lastName: 'Myers',
      team: 'SEA',
      timeAgo: '42m ago',
      clipImage: 'https://images.unsplash.com/photo-1698202770365-210c5f4480b6?w=1080&auto=format&fit=crop&q=80',
      likes: '3.9M',
      comments: '880'
    },
    {
      id: 'sb-4',
      minute: 'Q2 4:12',
      type: 'touchdown',
      headline: 'PATRIOTS ANSWER: MAYE RED-ZONE STRIKE CUTS DEFICIT',
      subtext: 'Drake Maye escapes pocket pressure and fires a 14-yard laser into tight window.',
      lastName: 'Maye',
      team: 'NE',
      timeAgo: '55m ago',
      clipImage: 'https://images.unsplash.com/photo-1489358921548-9b3f69a1eb4a?w=1080&auto=format&fit=crop&q=80',
      likes: '6.1M',
      comments: '12.4K'
    },
    {
      id: 'sb-5',
      minute: 'Q1 8:30',
      type: 'interception',
      headline: 'WITHERSPOON PICK-SIX JUMPSTARTS SEATTLE MOMENTUM',
      subtext: 'Cornerback reads the slant route perfectly for a 45-yard interception return.',
      lastName: 'Witherspoon',
      team: 'SEA',
      timeAgo: '1h ago',
      clipImage: 'https://images.unsplash.com/photo-1757587986665-f51004989a86?w=1080&auto=format&fit=crop&q=80',
      likes: '11M',
      comments: '22K'
    },
    {
      id: 'sb-6',
      minute: 'Q1 12:40',
      type: 'field-goal',
      headline: 'MYERS 48-YARD FIELD GOAL OPENS SCORING',
      subtext: 'Jason Myers nails a 48-yard kick on the opening Seahawks drive.',
      lastName: 'Myers',
      team: 'SEA',
      timeAgo: '1h 10m ago',
      clipImage: 'https://images.unsplash.com/photo-1698202770365-210c5f4480b6?w=1080&auto=format&fit=crop&q=80',
      likes: '4.2M',
      comments: '1.2K'
    },
    {
      id: 'sb-7',
      minute: 'Q1 4:20',
      type: 'defense',
      headline: 'BOYE MAFE STRIP-SACK HALTS NEW ENGLAND DRIVE',
      subtext: 'Mafe blows past left tackle to strip the ball on third and long.',
      lastName: 'Mafe',
      team: 'SEA',
      timeAgo: '1h 20m ago',
      clipImage: 'https://images.unsplash.com/photo-1620397629667-6e4ed81766a4?w=1080&auto=format&fit=crop&q=80',
      likes: '7.8M',
      comments: '14K'
    },
    {
      id: 'sb-8',
      minute: 'Q1 0:15',
      type: 'strike',
      headline: 'CHARBONNET 24-YARD EXPLOSIVE POWER RUN',
      subtext: 'Zach Charbonnet carries three tacklers across midfield for a huge first down.',
      lastName: 'Charbonnet',
      team: 'SEA',
      timeAgo: '1h 35m ago',
      clipImage: 'https://images.unsplash.com/photo-1489358921548-9b3f69a1eb4a?w=1080&auto=format&fit=crop&q=80',
      likes: '5.5M',
      comments: '6.4K'
    }
  ]
};

export const OPERATION_EPIC_FURY_EVENT: SportsEventData = {
  id: 'operation-epic-fury',
  eventType: 'news',
  title: 'OPERATION EPIC FURY',
  subtitle: 'BREAKING NEWS · CENTCOM LIVE',
  venue: 'Persian Gulf & Iranian Airspace',
  logoUrl: 'https://data1.ibtimes.co.in/en/full/829390/trump-claims-us-doing-very-well-operation-epic-fury-against-iran.jpg',
  themeStyle: {
    accentColor: '#ef4444',
    borderColor: 'rgba(239, 68, 68, 0.95)',
    glowColor: 'rgba(239, 68, 68, 0.45)',
    badgeBg: 'linear-gradient(135deg, #450a0a 0%, #991b1b 50%, #ef4444 100%)',
    ctaGradient: 'from-red-600 via-rose-600 to-red-500',
    ctaTextColor: '#ffffff'
  },
  timeDisplay: '14:48',
  ctaTimeLabel: 'JOIN LIVE COVERAGE ▶',
  externalCoverageUrl: 'https://en.wikipedia.org/wiki/2026_Iran_war',
  stories: [
    {
      id: 'oef-1',
      minute: '14:48',
      type: 'strike',
      headline: 'STEALTH B-2 BOMBERS LAUNCH PRECISION STRIKES ON HARDENED SILOS',
      subtext: 'USAF B-2 Spirit stealth bombers deployed precision bunker-penetrating ordnance targeting command bunkers in central Iran.',
      lastName: 'USAF',
      team: 'B-2',
      timeAgo: '4m ago',
      clipImage: 'https://images.unsplash.com/photo-1782419803484-8ad84f965e83?w=1080&auto=format&fit=crop&q=80',
      videoUrl: '/videos/epic_sortie_2.webm',
      likes: '840K',
      comments: '42K'
    },
    {
      id: 'oef-2',
      minute: '14:34',
      type: 'naval',
      headline: 'CARRIER STRIKE GROUP FIRES OVER 120 TOMAHAWK CRUISE MISSILES',
      subtext: 'USS Dwight D. Eisenhower and guided missile destroyers in the Persian Gulf unleash coordinated tactical salvos.',
      lastName: 'NAVY',
      team: 'CSG',
      timeAgo: '18m ago',
      clipImage: 'https://images.unsplash.com/photo-1685178863425-9dacad84e74c?w=1080&auto=format&fit=crop&q=80',
      likes: '1.2M',
      comments: '68K'
    },
    {
      id: 'oef-3',
      minute: '14:10',
      type: 'defense',
      headline: 'PATRIOT & THAAD BATTERIES INTERCEPT RETALIATORY MISSILE WAVES',
      subtext: 'Regional air defense nodes in Bahrain and Qatar confirm multi-layered kinetic intercepts of medium-range ballistic threats.',
      lastName: 'CENTCOM',
      team: 'THAAD',
      timeAgo: '42m ago',
      clipImage: 'https://images.unsplash.com/photo-1457364887197-9150188c107b?w=1080&auto=format&fit=crop&q=80',
      videoUrl: '/videos/epic_defense_1.webm',
      likes: '950K',
      comments: '37K'
    },
    {
      id: 'oef-4',
      minute: '13:52',
      type: 'briefing',
      headline: 'PENTAGON BRIEFING: IRANIAN COMMAND & AIR DEFENSES DEGRADED',
      subtext: 'Defense officials confirm initial 100 hours of Operation Epic Fury neutralized 75% of early warning radar radar stations.',
      lastName: 'DoD',
      team: 'BRIEF',
      timeAgo: '1h ago',
      clipImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1080&auto=format&fit=crop&q=80',
      likes: '620K',
      comments: '24K'
    },
    {
      id: 'oef-5',
      minute: '12:45',
      type: 'alert',
      headline: 'JOINT CHIEFS ISSUE EMERGENCY REGIONAL AIRSPACE CLOSURE NOTICE',
      subtext: 'Commercial aviation rerouted away from Strait of Hormuz and Gulf of Oman amidst ongoing tactical sorties.',
      lastName: 'FAA',
      team: 'NOTAM',
      timeAgo: '2h ago',
      clipImage: 'https://images.unsplash.com/photo-1574357126381-e5acc881e37c?w=1080&auto=format&fit=crop&q=80',
      likes: '1.5M',
      comments: '91K'
    },
    {
      id: 'oef-6',
      minute: '11:50',
      type: 'strike',
      headline: 'SATELLITE RECON REVEALS RUNWAY DESTRUCTION AT AIRBASES',
      subtext: 'High-resolution imaging confirms neutralizing kinetic strikes across western air strips.',
      lastName: 'NGA',
      team: 'SAT',
      timeAgo: '3h ago',
      clipImage: 'https://images.unsplash.com/photo-1457364887197-9150188c107b?w=1080&auto=format&fit=crop&q=80',
      likes: '710K',
      comments: '28K'
    },
    {
      id: 'oef-7',
      minute: '10:30',
      type: 'naval',
      headline: 'US NAVY DESTROYERS ENGAGE RETALIATORY DRONE SWARMS',
      subtext: 'Phalanx CIWS and SM-2 missiles down 18 one-way attack drones over Bab-el-Mandeb.',
      lastName: 'NAVY',
      team: 'DDG',
      timeAgo: '4h ago',
      clipImage: 'https://images.unsplash.com/photo-1685178863425-9dacad84e74c?w=1080&auto=format&fit=crop&q=80',
      likes: '1.1M',
      comments: '52K'
    },
    {
      id: 'oef-8',
      minute: '09:15',
      type: 'briefing',
      headline: 'WHITE HOUSE SITUATION ROOM ADDRESS CONFIRMS OPERATION',
      subtext: 'Presidential national security address formally outlines objectives of Operation Epic Fury.',
      lastName: 'POTUS',
      team: 'EXEC',
      timeAgo: '5h ago',
      clipImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1080&auto=format&fit=crop&q=80',
      likes: '2.1M',
      comments: '115K'
    }
  ]
};

export const SPORTS_EVENTS: Record<string, SportsEventData> = {
  'super-bowl-lx': SUPER_BOWL_LX_EVENT,
  'fifa-world-cup': FIFA_WORLD_CUP_EVENT,
  'operation-epic-fury': OPERATION_EPIC_FURY_EVENT
};
