import { LiveMatchData, StorySlide, TimelineMilestone } from '../types/widget';

export const MOCK_LIVE_MATCH: LiveMatchData = {
  competitionBadge: 'FIFA',
  competitionName: 'World Cup Final',
  matchStatus: 'LIVE',
  matchMinute: "89'",
  homeTeam: {
    code: 'ARG',
    name: 'Argentina',
    flagUrl: 'https://images.unsplash.com/photo-1543351611-58f69d7c1781?w=100&auto=format&fit=crop&q=80',
    score: 4,
    odds: '1.46'
  },
  awayTeam: {
    code: 'ESP',
    name: 'Spain',
    flagUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=100&auto=format&fit=crop&q=80',
    score: 1,
    odds: '5.50'
  },
  drawOdds: '4.10',
  headline: 'MESSI DOES IT AGAIN: HAT-TRICK. WORLD CUP ARGENTINA.',
  fallbackImageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&auto=format&fit=crop&q=80',
  updatedAgo: '1m ago',
  events: [
    {
      id: 'e1',
      minute: "87'",
      type: 'card-red',
      title: 'Red Card for Enzo!',
      player: 'Enzo Fernández',
      team: 'ARG',
      description: 'Second yellow for a tactical foul. Argentina left with 10 men in the final minutes.',
      imageUrl: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=600&auto=format&fit=crop&q=80',
      likes: '12M',
      comments: '3.2K'
    },
    {
      id: 'e2',
      minute: "76'",
      type: 'goal',
      title: 'GOAL! Hat-trick for Messi!',
      player: 'Lionel Messi',
      team: 'ARG',
      description: 'Stunning curler into the top corner from outside the box. Unstoppable finish!',
      imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&auto=format&fit=crop&q=80',
      likes: '24M',
      comments: '18.4K'
    },
    {
      id: 'e3',
      minute: "64'",
      type: 'card-yellow',
      title: 'Yellow Card: Gavi',
      player: 'Gavi',
      team: 'ESP',
      description: 'Aggressive challenge in midfield to break up a counter-attack.',
      likes: '4.1M',
      comments: '820'
    },
    {
      id: 'e4',
      minute: "47'",
      type: 'var',
      title: 'VAR Decision: Goal Stands',
      player: 'Álvarez',
      team: 'ARG',
      description: 'Lengthy review for potential offside overturned. Score updated to 3-1.',
      likes: '8.8M',
      comments: '2.5K'
    },
    {
      id: 'e5',
      minute: "29'",
      type: 'goal',
      title: 'GOAL! Spain answers',
      player: 'Yamal',
      team: 'ESP',
      description: 'Incredible solo run down the right flank followed by a low driven strike.',
      likes: '15M',
      comments: '6.7K'
    }
  ]
};

export const MOCK_TIMELINE_STORY: {
  headline: string;
  category: string;
  timestamp: string;
  summary: string;
  imageUrl: string;
  readTime: string;
  milestones: TimelineMilestone[];
} = {
  headline: 'SpaceX Starship Completes Orbital Catch Mechanism Test',
  category: 'AEROSPACE · BREAKING',
  timestamp: 'Just now',
  summary: 'Mechanical arms ("chopsticks") successfully captured Super Heavy booster on launch pad after re-entry.',
  imageUrl: 'https://images.unsplash.com/photo-1517976487504-59a1a051c29c?w=800&auto=format&fit=crop&q=80',
  readTime: '3 min read',
  milestones: [
    {
      id: 'm1',
      timestamp: '14:22',
      timeAgo: '2m ago',
      headline: 'Tower catch verified',
      summary: 'Booster safely secured in launch mount without structural compromise.',
      isImportant: true
    },
    {
      id: 'm2',
      timestamp: '14:15',
      timeAgo: '9m ago',
      headline: 'Booster landing burn starts',
      summary: 'Center three Raptor engines reignited for precision deceleration approach.'
    },
    {
      id: 'm3',
      timestamp: '14:02',
      timeAgo: '22m ago',
      headline: 'Hot staging separation',
      summary: 'Second stage ignited while still attached to booster, clean departure.'
    },
    {
      id: 'm4',
      timestamp: '13:55',
      timeAgo: '29m ago',
      headline: 'Liftoff from Starbase',
      summary: 'All 33 Raptor engines nominal through maximum aerodynamic pressure (Max Q).'
    }
  ]
};

export const MOCK_HERO_STORIES = [
  {
    id: 'h1',
    category: 'DEEP DIVE · TECHNOLOGY',
    headline: 'Why Quantum Computing Finally Broke Through the 1,000-Qubit Error Wall',
    snippet: 'New topological braiding techniques allow error correction at room temperature, unlocking practical cryptography shifts.',
    readTime: 'Read 2 min ›',
    likes: '12M',
    comments: '3.2K',
    imageUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'h2',
    category: 'CLIMATE & ENERGY',
    headline: 'Next-Gen Solid State Batteries Enter Mass EV Production Line',
    snippet: 'With 800 miles per 10-minute charge, the automotive transition reaches cost parity with combustion.',
    readTime: 'Read 3 min ›',
    likes: '8.4M',
    comments: '1.9K',
    imageUrl: 'https://images.unsplash.com/photo-1558441719-8b489c652790?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'h3',
    category: 'GLOBAL ECONOMY',
    headline: 'Central Banks Announce Unified Cross-Border Settlement Protocol',
    snippet: 'Instant foreign exchange settlement eliminates multi-day correspondent banking friction.',
    readTime: 'Read 2 min ›',
    likes: '5.2M',
    comments: '940',
    imageUrl: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&auto=format&fit=crop&q=80'
  }
];

export const MOCK_CAROUSEL_ITEMS = [
  {
    id: 'c1',
    title: 'Nvidia Unveils Next Architecture with 4x Efficiency',
    category: 'Tech',
    timeAgo: '12m ago',
    likes: '142K',
    comments: '1.2K',
    cta: 'Read 1 min ›',
    thumbnail: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'c2',
    title: 'Champions League: Real Madrid Claims Late Winner in Munich',
    category: 'Sports',
    timeAgo: '28m ago',
    likes: '98K',
    comments: '4.3K',
    cta: 'Highlights ›',
    thumbnail: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'c3',
    title: 'James Webb Detects Water Vapor on Habitable-Zone Exoplanet',
    category: 'Science',
    timeAgo: '45m ago',
    likes: '230K',
    comments: '5.1K',
    cta: 'Discover ›',
    thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'c4',
    title: 'Global Markets Rally Following Key Inflation Report',
    category: 'Finance',
    timeAgo: '1h ago',
    likes: '45K',
    comments: '630',
    cta: 'Analysis ›',
    thumbnail: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=300&auto=format&fit=crop&q=80'
  },
  {
    id: 'c5',
    title: 'Electric Aviation Completes First Trans-Alpine Commercial Flight',
    category: 'Mobility',
    timeAgo: '2h ago',
    likes: '67K',
    comments: '890',
    cta: 'Read 2 min ›',
    thumbnail: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=300&auto=format&fit=crop&q=80'
  }
];

export const MOCK_STORIES: StorySlide[] = [
  {
    id: 's1',
    imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=1080&auto=format&fit=crop&q=80',
    headline: 'RED CARD FOR ENZO! ARGENTINA LEFT WITH 10 MEN IN THE FINAL',
    snippet: 'Late tactical challenge halts counter attack, referee shows second yellow. 5 minutes stoppage time.',
    author: 'World Cup Pulse Live',
    likes: '12M',
    comments: '3.2K',
    durationMs: 5000
  },
  {
    id: 's2',
    imageUrl: 'https://images.unsplash.com/photo-1543351611-58f69d7c1781?w=1080&auto=format&fit=crop&q=80',
    headline: 'MESSI HAT-TRICK: CELEBRATIONS ERUPT IN BUENOS AIRES',
    snippet: 'Fans gather at the Obelisco as the final whistle approaches in Qatar replay showdown.',
    author: 'World News Desk',
    likes: '28M',
    comments: '44K',
    durationMs: 5000
  },
  {
    id: 's3',
    imageUrl: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=1080&auto=format&fit=crop&q=80',
    headline: 'TACTICAL BREAKDOWN: HOW ARGENTINA OVERRAN THE MIDFIELD',
    snippet: 'High press and inverted wingers created numerical superiority throughout both halves.',
    author: 'Tactics Weekly',
    likes: '4.8M',
    comments: '1.1K',
    durationMs: 5000
  }
];
