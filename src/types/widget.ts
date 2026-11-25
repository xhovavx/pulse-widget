/**
 * Core domain types for PulseWidget (Adaptive Lock-Screen System).
 * Based on the design specification "The wallpaper screen as a home for widgets" (Hovav Nuriel).
 */

export type WidgetLayoutMode = 
  | 'single-hero'          // Layout 1: Focused and minimal single dynamic hero card
  | 'unfolding-timeline'   // Layout 2: Developing story 70/30 dual-panel timeline
  | 'compact-carousel'     // Layout 3: Fast scanning low-profile horizontal carousel
  | 'live-event-ticker';   // Layout 4: Partner-themed live event & sports ticker

export type TickerInteractionState = 
  | 'watch'       // State 1: Looping clip, live score, auto-refreshing feed
  | 'read'        // State 2: Feed item expanded with larger image & detailed copy
  | 'odds'        // State 3: Betting odds revealed (1 / X / 2)
  | 'immerse';    // State 4: Fullscreen locked story view with segmented progress

export type HeroInteractionStyle = 'horizontal-peek' | 'vertical-stack';

export type UserPersona = 'deep-diver' | 'scanner' | 'event-follower';

export interface SignalProfile {
  // Context signals (Base)
  timeOfDay: 'morning' | 'afternoon' | 'evening' | 'late-night';
  location: string;
  breakingNewsAlert: boolean;
  
  // Stated Intent signals
  selectedTopics: string[];
  densityPreference: 'minimal' | 'content-rich';
  
  // Learned Habits
  tapCount: number;
  swipeCount: number;
  likesCount: number;
  averageGlanceDurationSeconds: number;
  persona: UserPersona;
}

export interface OEMThemeConfig {
  id: string;
  name: string;
  partnerBrand: string;
  accentColor: string;
  glowColor: string;
  borderColor: string;
  badgeBg: string;
  badgeTextColor: string;
  ctaBg: string;
  ctaTextColor: string;
  fontFamily: string;
  borderRadius: string;
  sponsorTag?: string;
  sponsorLogoUrl?: string;
}

export interface TimelineMilestone {
  id: string;
  timestamp: string;
  timeAgo: string;
  headline: string;
  summary: string;
  isImportant?: boolean;
}

export interface EventFeedItem {
  id: string;
  minute: string;
  type: 'goal' | 'card-yellow' | 'card-red' | 'var' | 'kickoff' | 'sub';
  title: string;
  description: string;
  player?: string;
  team: string;
  imageUrl?: string;
  likes: string;
  comments: string;
}

export interface LiveMatchData {
  competitionBadge: string;
  competitionName: string;
  matchStatus: 'LIVE' | 'HALF_TIME' | 'FINAL';
  matchMinute: string;
  homeTeam: {
    code: string;
    name: string;
    flagUrl: string;
    score: number;
    odds: string;
  };
  awayTeam: {
    code: string;
    name: string;
    flagUrl: string;
    score: number;
    odds: string;
  };
  drawOdds?: string;
  headline: string;
  videoUrl?: string;
  fallbackImageUrl: string;
  updatedAgo: string;
  events: EventFeedItem[];
}

export interface StorySlide {
  id: string;
  imageUrl: string;
  videoUrl?: string;
  headline: string;
  snippet: string;
  author: string;
  likes: string;
  comments: string;
  durationMs: number;
}

export interface EdgeCaseState {
  isOffline: boolean;
  videoFails: boolean;
  unlockCancelled: boolean;
  matchEnded: boolean;
  noSponsor: boolean;
  oddsRestricted: boolean;
}

export interface AnalyticsMetrics {
  viewableImpressions: number; // >= 50% visible for >= 1s
  repeatGlanceCount: number;   // repeat glances in same event
  itemViews: number;           // carousel/feed items viewed
  storyViews: number;          // full-screen story opens
  taps: number;                // all interactions
  ctr: number;                 // taps / viewable impressions
  cpcRevenue: number;          // CTR * CPC benchmark * impressions
}
