import type { Spirit, ThreatLevel } from '@/entities/spirit';

const threatLevels: ThreatLevel[] = ['Low', 'Medium', 'High', 'Critical'];
const locations = [
  'Shibuya',
  'Shinjuku',
  'Akihabara',
  'Harajuku',
  'Ueno',
  'Asakusa',
  'Ginza',
  'Roppongi',
];

const spiritNames = [
  'Kitsune',
  'Tengu',
  'Oni',
  'Kappa',
  'Yuki-onna',
  'Nue',
  'Bakeneko',
  'Tanuki',
  'Jorogumo',
  'Kodama',
];

let spirits: Spirit[] = [
  {
    id: '1',
    name: 'Kitsune',
    threatLevel: 'Medium',
    location: 'Shibuya',
    status: 'Active',
  },
  {
    id: '2',
    name: 'Tengu',
    threatLevel: 'High',
    location: 'Shinjuku',
    status: 'Active',
  },
  {
    id: '3',
    name: 'Oni',
    threatLevel: 'Critical',
    location: 'Akihabara',
    status: 'Active',
  },
  {
    id: '4',
    name: 'Kappa',
    threatLevel: 'Low',
    location: 'Harajuku',
    status: 'Active',
  },
  {
    id: '5',
    name: 'Yuki-onna',
    threatLevel: 'Medium',
    location: 'Ueno',
    status: 'Active',
  },
  {
    id: '6',
    name: 'Nue',
    threatLevel: 'High',
    location: 'Asakusa',
    status: 'Active',
  },
  {
    id: '7',
    name: 'Bakeneko',
    threatLevel: 'Low',
    location: 'Ginza',
    status: 'Active',
  },
  {
    id: '8',
    name: 'Tanuki',
    threatLevel: 'Medium',
    location: 'Roppongi',
    status: 'Active',
  },
  {
    id: '9',
    name: 'Jorogumo',
    threatLevel: 'Critical',
    location: 'Shibuya',
    status: 'Active',
  },
  {
    id: '10',
    name: 'Kodama',
    threatLevel: 'Low',
    location: 'Shinjuku',
    status: 'Active',
  },
  {
    id: '11',
    name: 'Kitsune',
    threatLevel: 'High',
    location: 'Asakusa',
    status: 'Active',
  },
  {
    id: '12',
    name: 'Tengu',
    threatLevel: 'Medium',
    location: 'Ginza',
    status: 'Active',
  },
];

export function getMockSpirits(): Spirit[] {
  return [...spirits];
}

export function updateSpiritThreatLevel(id: string, newLevel: ThreatLevel): void {
  const spirit = spirits.find((s) => s.id === id);
  if (spirit) {
    spirit.threatLevel = newLevel;
  }
}

export function captureSpirit(id: string): Spirit {
  const spirit = spirits.find((s) => s.id === id);
  if (!spirit) {
    throw new Error('Spirit not found');
  }
  if (spirit.status === 'Captured') {
    throw new Error('Spirit already captured');
  }
  spirit.status = 'Captured';
  return spirit;
}

export function getRandomSpirit(): Spirit | null {
  const activeSpirits = spirits.filter((s) => s.status === 'Active');
  if (activeSpirits.length === 0) return null;
  return activeSpirits[Math.floor(Math.random() * activeSpirits.length)];
}

export function getRandomThreatLevel(): ThreatLevel {
  return threatLevels[Math.floor(Math.random() * threatLevels.length)];
}
