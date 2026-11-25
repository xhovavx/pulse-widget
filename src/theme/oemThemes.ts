import { OEMThemeConfig } from '../types/widget';

export const OEM_THEMES: Record<string, OEMThemeConfig> = {
  'fifa-gold': {
    id: 'fifa-gold',
    name: 'FIFA Official Tournament (Branded)',
    partnerBrand: 'FIFA World Cup',
    accentColor: '#fbbf24', // Amber/Gold
    glowColor: 'rgba(251, 191, 36, 0.45)',
    borderColor: '#f59e0b',
    badgeBg: 'linear-gradient(135deg, #b45309 0%, #fbbf24 100%)',
    badgeTextColor: '#000000',
    ctaBg: '#fbbf24',
    ctaTextColor: '#000000',
    fontFamily: 'Inter, sans-serif',
    borderRadius: '1.25rem',
    sponsorTag: 'Official Partner',
  },
  'samsung-oneui': {
    id: 'samsung-oneui',
    name: 'Samsung OneUI 7.0',
    partnerBrand: 'Galaxy Ecosystem',
    accentColor: '#3b82f6', // Vivid Blue
    glowColor: 'rgba(59, 130, 246, 0.35)',
    borderColor: 'rgba(59, 130, 246, 0.5)',
    badgeBg: 'rgba(59, 130, 246, 0.2)',
    badgeTextColor: '#60a5fa',
    ctaBg: '#2563eb',
    ctaTextColor: '#ffffff',
    fontFamily: 'Inter, sans-serif',
    borderRadius: '1.5rem',
  },
  'xiaomi-hyperos': {
    id: 'xiaomi-hyperos',
    name: 'Xiaomi HyperOS 2',
    partnerBrand: 'HyperOS News',
    accentColor: '#f97316', // Vibrant Orange
    glowColor: 'rgba(249, 115, 22, 0.4)',
    borderColor: 'rgba(249, 115, 22, 0.6)',
    badgeBg: 'rgba(249, 115, 22, 0.25)',
    badgeTextColor: '#fdba74',
    ctaBg: '#ea580c',
    ctaTextColor: '#ffffff',
    fontFamily: 'Inter, sans-serif',
    borderRadius: '1.125rem',
  },
  'pixel-material': {
    id: 'pixel-material',
    name: 'Google Pixel (Material You)',
    partnerBrand: 'Pixel Pulse',
    accentColor: '#a78bfa', // Lavender Purple
    glowColor: 'rgba(167, 139, 250, 0.3)',
    borderColor: 'rgba(167, 139, 250, 0.4)',
    badgeBg: 'rgba(167, 139, 250, 0.2)',
    badgeTextColor: '#ddd6fe',
    ctaBg: '#7c3aed',
    ctaTextColor: '#ffffff',
    fontFamily: 'Inter, sans-serif',
    borderRadius: '1.75rem',
  },
  'neutral-oem': {
    id: 'neutral-oem',
    name: 'Neutral OEM Fallback (No Sponsor)',
    partnerBrand: 'Lockscreen Hub',
    accentColor: '#94a3b8', // Neutral Slate
    glowColor: 'rgba(148, 163, 184, 0.15)',
    borderColor: 'rgba(255, 255, 255, 0.15)',
    badgeBg: 'rgba(255, 255, 255, 0.1)',
    badgeTextColor: '#e2e8f0',
    ctaBg: 'rgba(255, 255, 255, 0.15)',
    ctaTextColor: '#ffffff',
    fontFamily: 'Inter, sans-serif',
    borderRadius: '1.25rem',
  }
};
