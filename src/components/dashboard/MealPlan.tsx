"use client";

import { useApp } from "@/context/AppContext";
import { Card, CardTitle } from "@/components/ui/Card";
import { useState } from "react";
import { ArrowRight, Target } from "lucide-react";

// Types for our Meal Plans
type MealDay = {
  day: string;
  bf: string;
  ln: string;
  dn: string;
  reason: string;
};

type DietPlan = {
  boost: MealDay[];
  maintain: MealDay[];
};

type MealPlans = {
  'vegetarian': DietPlan;
  'non-vegetarian': DietPlan;
};

const MEAL_PLANS: MealPlans = {
  'vegetarian': {
    boost: [
      { day: 'Mon', bf: '1 cup Oatmeal + 1/2 cup Strawberries + 1 tbsp Pumpkin Seeds', ln: '1 cup Lentil Soup (Dal) + 1 tsp Lemon Juice', dn: '1 cup Spinach & Tofu Curry + 2 Roti', reason: 'Focus: High Iron + Vit C for max absorption.' },
      { day: 'Tue', bf: '1.5 cups Poha with Peanuts & Peas', ln: '1 bowl Chickpea Salad with 1/2 Bell Pepper', dn: '1 cup Broccoli & Quinoa Stir-fry', reason: 'Focus: Iron-rich legumes and Vitamin C veggies.' },
      { day: 'Wed', bf: '1 glass Green Smoothie (1 cup Spinach + 1 Banana)', ln: '1 cup Rajma (Kidney Beans) + 1 cup Rice', dn: '1 bowl Mixed Veg Soup with 1/2 cup Beans', reason: 'Focus: Beans are top-tier iron sources.' },
      { day: 'Thu', bf: '1 cup Upma with Carrots & Peas', ln: '1 cup Soy Chunk Curry + 2 Roti', dn: '1 cup Palak Paneer (Spinach)', reason: 'Focus: Soy has high iron content.' },
      { day: 'Fri', bf: '1 cup Muesli + 1 cup Almond Milk + 3 Dates', ln: '1 cup Spinach Rice with Lemon', dn: '150g Paneer Tikka + Green Salad', reason: 'Focus: Dates and greens boost hemoglobin.' },
      { day: 'Sat', bf: '2 Besan Chillas (Chickpea Flour)', ln: '2 Black Bean Tacos with Salsa', dn: '1 bowl Vegetable Stew with 1/2 cup Lentils', reason: 'Focus: Chickpeas are iron powerhouses.' },
      { day: 'Sun', bf: '3 Idlis + 1 bowl Sambar (Drumstick)', ln: '1 cup Mushroom & Green Pea Masala', dn: '1 bowl Beetroot & Carrot Salad + Soup', reason: 'Focus: Beetroot supports blood health.' },
    ],
    maintain: [
      { day: 'Mon', bf: '1 cup Yogurt Parfait with Fruit', ln: '1 Veggie Wrap with Hummus', dn: '1 plate Pasta with Tomato Sauce', reason: 'Focus: Balanced energy & minerals.' },
      { day: 'Tue', bf: '2 slices Toast with 1/2 Avocado', ln: '1 cup Rice + 1/2 cup Dal + Yogurt', dn: '1 bowl Vegetable Stir-fry', reason: 'Focus: Fiber and healthy fats.' },
      { day: 'Wed', bf: '1 Smoothie Bowl (Berries)', ln: '1 cup Paneer Rice', dn: 'Grilled Veggies + 1 slice Bread', reason: 'Focus: Protein and vitamins.' },
      { day: 'Thu', bf: '2 Pancakes with Syrup', ln: '1 plate Vegetable Fried Rice', dn: '1 bowl Soup + Salad', reason: 'Focus: Light and balanced.' },
      { day: 'Fri', bf: '1 cup Oatmeal + 1 Apple', ln: '1 cup Curd Rice with Pickle', dn: '2 slices Pizza (Veggie)', reason: 'Focus: Comfort food with nutrients.' },
      { day: 'Sat', bf: '1 Aloo Paratha + Curd', ln: '1 Sandwich with Cheese', dn: '1 bowl Noodles with Veggies', reason: 'Focus: Weekend variety.' },
      { day: 'Sun', bf: '2 Dosas + Chutney', ln: '1 plate Vegetable Biryani', dn: '1 bowl Fruit Salad', reason: 'Focus: Enjoyable Sunday meal.' },
    ]
  },
  'non-vegetarian': {
    boost: [
      { day: 'Mon', bf: '2 Boiled Eggs + 1 glass Orange Juice', ln: '150g Chicken Liver Fry / Spinach Chicken', dn: '1 Fish Curry fillet + 1 cup Rice', reason: 'Focus: Heme iron (Eggs/Organ meats) is best.' },
      { day: 'Tue', bf: '1 cup Oatmeal + 1/2 cup Berries', ln: '150g Minced Meat (Keema) Matar', dn: '1 bowl Lentil Soup with Shredded Chicken', reason: 'Focus: Red meat boosts iron rapidly.' },
      { day: 'Wed', bf: '1 Chicken Sandwich + 1 Apple', ln: '1 cup Spinach & Egg Curry (2 eggs)', dn: '1 Grilled Fish fillet with Lemon', reason: 'Focus: Seafood + Vit C absorption.' },
      { day: 'Thu', bf: '1 Smoothie + 2 Scrambled Eggs', ln: '150g Chicken Stir-fry with Peppers', dn: '1 bowl Bean & Meat Stew', reason: 'Focus: Mixing meat and beans doubles iron.' },
      { day: 'Fri', bf: '1 slice Egg Toast + 1 Fruit', ln: '150g Mutton Curry (Iron Rich)', dn: '1 bowl Chicken Soup', reason: 'Focus: Mutton is excellent for hemoglobin.' },
      { day: 'Sat', bf: '2 Pancakes + 2 slices Turkey Bacon', ln: '1 Tuna Salad Sandwich', dn: '1 Roast Chicken Leg + Greens', reason: 'Focus: Tuna is a convenient iron source.' },
      { day: 'Sun', bf: '2 Egg Masala Omelette', ln: '2 Fish Fry pieces + 1 cup Rice', dn: '1 bowl Chicken Stew with Veggies', reason: 'Focus: Protein-packed Sunday.' },
    ],
    maintain: [
      { day: 'Mon', bf: '1 bowl Cereal + Milk', ln: '1 Chicken Salad Wrap', dn: '1 plate Spaghetti Bolognese', reason: 'Focus: Balanced protein.' },
      { day: 'Tue', bf: '2 slices Toast + Jam + 1 Egg', ln: '1 cup Rice + Chicken Curry', dn: 'Veggie & Meat Stir-fry', reason: 'Focus: Steady energy.' },
      { day: 'Wed', bf: '1 cup Yogurt + Fruit', ln: '1 Ham Sandwich', dn: 'Fish & Chips (Baked)', reason: 'Focus: Lighter meals.' },
      { day: 'Thu', bf: '1 Bagel + Cream Cheese', ln: 'Leftover Curry', dn: 'Soup + Bread', reason: 'Focus: Easy maintenance.' },
      { day: 'Fri', bf: '2 Scrambled Eggs', ln: '1 Burger (Homemade)', dn: '2 slices Pizza', reason: 'Focus: Fun food Friday.' },
      { day: 'Sat', bf: '2 Waffles', ln: '1 Chicken Caesar Salad', dn: '2 Tacos', reason: 'Focus: Variety.' },
      { day: 'Sun', bf: 'Full Breakfast (Egg, Beans)', ln: 'Roast Dinner', dn: 'Light Sandwich', reason: 'Focus: Traditional meals.' },
    ]
  }
};

export function MealPlan() {
  const { user } = useApp();
  const [selectedDay, setSelectedDay] = useState(0);

  // 1. Determine Diet
  const diet = user?.diet || 'non-vegetarian';
  
  // 2. Determine Intensity based on Hb Gap
  const currentHb = user?.lastHb ? parseFloat(user.lastHb) : 12; 
  const targetHb = user?.targetHb ? parseFloat(user.targetHb) : null;
  
  let intensity: 'boost' | 'maintain' = 'maintain';
  let gap = 0;

  if (targetHb) {
    gap = targetHb - currentHb;
    intensity = gap > 0 ? 'boost' : 'maintain';
  } else {
    // Fallback if no target set: < 12 implies boost needed
    intensity = currentHb < 12 ? 'boost' : 'maintain';
  }

  // 3. Select Plan
  const plan = MEAL_PLANS[diet][intensity];
  const today = plan[selectedDay];

  return (
    <Card className="mb-20"> {/* Margin bottom for scroll */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <CardTitle>Weekly Meal Plan</CardTitle>
          <div className="flex items-center gap-2 mt-1">
            <p className="text-xs text-gray-500">
              Target: <span className="font-bold text-gray-800">{targetHb ? `${targetHb} g/dL` : 'Not set'}</span>
            </p>
            {gap > 0 && (
               <span className="text-[10px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded-md font-bold flex items-center">
                 <Target size={10} className="mr-1"/> +{gap.toFixed(1)} to go
               </span>
            )}
          </div>
        </div>
        
        {/* Dynamic Badge */}
        <div className={`px-3 py-1 rounded-full text-xs font-bold border ${
          intensity === 'boost' 
            ? 'bg-red-100 text-red-700 border-red-200' 
            : 'bg-green-100 text-green-700 border-green-200'
        }`}>
          {intensity === 'boost' ? '⚡ Iron Boost' : '🛡️ Maintenance'}
        </div>
      </div>
      
      {/* Day Selector */}
      <div className="flex overflow-x-auto gap-2 mb-4 pb-2 no-scrollbar">
        {plan.map((p, i) => (
          <button
            key={p.day}
            onClick={() => setSelectedDay(i)}
            className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
              i === selectedDay 
                ? 'bg-gray-800 text-white shadow-md' 
                : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
            }`}
          >
            {p.day}
          </button>
        ))}
      </div>

      {/* Meals */}
      <div className="space-y-4">
        <div className="p-3 bg-orange-50 rounded-xl border border-orange-100">
          <span className="text-xs font-bold text-orange-500 uppercase tracking-wide">Breakfast</span>
          <p className="text-gray-800 font-medium text-sm">{today.bf}</p>
        </div>
        <div className="p-3 bg-yellow-50 rounded-xl border border-yellow-100">
          <span className="text-xs font-bold text-yellow-600 uppercase tracking-wide">Lunch</span>
          <p className="text-gray-800 font-medium text-sm">{today.ln}</p>
        </div>
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">Dinner</span>
          <p className="text-gray-800 font-medium text-sm">{today.dn}</p>
        </div>
      </div>

      <div className="mt-4 flex gap-3 items-start bg-blue-50 p-3 rounded-lg">
        <span className="text-lg">💡</span>
        <div>
          <p className="text-xs font-bold text-blue-700 uppercase mb-1">Why this plan?</p>
          <p className="text-sm text-blue-900 leading-relaxed">
            {today.reason}
          </p>
        </div>
      </div>
    </Card>
  );
}
