import { DailyLog, UserProfile } from "@/types";

export function calculateScore(log: DailyLog): number {
  let score = 30; // Base score

  // Diet (Max 40)
  if (log.leafyGreens) score += 10;
  if (log.beans) score += 10;
  if (log.ironRich) score += 10;
  if (log.vitaminC) score += 10;

  // Habits (Max 30)
  if (log.sleep >= 7) score += 15;
  else if (log.sleep >= 5) score += 5;
  
  if (log.water >= 8) score += 15;
  else if (log.water >= 5) score += 5;

  // Penalties
  if (log.drink !== 'none') score -= 10;

  return Math.min(Math.max(score, 0), 100);
}

export function getScoreStatus(score: number): { label: string; color: string } {
  if (score >= 80) return { label: 'Excellent', color: 'text-green-600' };
  if (score >= 60) return { label: 'Good', color: 'text-green-500' };
  if (score >= 40) return { label: 'Fair', color: 'text-yellow-500' };
  return { label: 'Poor', color: 'text-red-500' };
}

export function getDailyTip(log: DailyLog, user: UserProfile | null): string {
  // Prioritize biggest issues
  
  if (log.drink !== 'none') {
    return "Tannins in tea/coffee block iron absorption. Avoid them 1 hour before/after meals.";
  }

  if (log.ironRich && !log.vitaminC) {
    return "Iron needs a friend! Add lemon, orange, or peppers to boost absorption by up to 3x.";
  }

  if (log.sleep < 7) {
    return "Your body produces blood cells during rest. Aim for 7+ hours of sleep.";
  }

  if (!log.leafyGreens && !log.beans && !log.ironRich) {
    return "Fuel your body! Try adding spinach, lentils, or dates to your next meal.";
  }

  if (user?.diet === 'vegetarian' && !log.beans) {
    return "Plant iron is harder to absorb. Lentils and beans are your best friends!";
  }

  return "Consistency is key. Great job tracking your health today!";
}
