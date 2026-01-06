export type DietType = 'vegetarian' | 'non-vegetarian';

export interface UserProfile {
  name: string;
  diet: DietType;
  lastHb?: string; // Changed to string to handle input field easier, will parse when needed
  targetHb?: string; // New field for target goal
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
