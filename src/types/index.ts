export type DietType = 'vegetarian' | 'non-vegetarian';

export interface UserProfile {
  name: string;
  diet: DietType;
  lastHb?: number;
  goal: 'improve' | 'maintain';
  onboarded: boolean;
}

export interface DailyLog {
  date: string; // YYYY-MM-DD
  leafyGreens: boolean;
  beans: boolean; // Beans / Lentils
  vitaminC: boolean; // Fruits
  ironRich: boolean; // Eggs/Fish for non-veg, or extra iron source
  drink: 'tea' | 'coffee' | 'none';
  sleep: number; // hours
  water: number; // glasses
  score: number; // 0-100
}

export interface HbRecord {
  date: string;
  value: number;
}
