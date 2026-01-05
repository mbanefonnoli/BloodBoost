"use client";

import { useApp } from "@/context/AppContext";
import { Card, CardTitle } from "@/components/ui/Card";
import { useState } from "react";

const MEAL_PLANS = {
  'vegetarian': [
    { day: 'Mon', bf: 'Oatmeal + Strawberries', ln: 'Lentil Soup + Lemon', dn: 'Spinach Curry + Roti', reason: 'Oats have iron, berries have Vit C.' },
    { day: 'Tue', bf: 'Poha with Peanuts', ln: 'Chickpea Salad', dn: 'Tofu Stir-fry', reason: 'Chickpeas are iron powerhouses.' },
    { day: 'Wed', bf: 'Smoothie (Spinach + Banana)', ln: 'Rajma Rice', dn: 'Mixed Veg Soup', reason: 'Greens in smoothie masks taste.' },
    { day: 'Thu', bf: 'Upma with Veggies', ln: 'Dal Tadka + Rice', dn: 'Soy Chunks Curry', reason: 'Soy is excellent for iron.' },
    { day: 'Fri', bf: 'Muesli + Almond Milk', ln: 'Spinach Rice', dn: 'Paneer Tikka + Salad', reason: 'Spinach + Lemon rice is perfect.' },
    { day: 'Sat', bf: 'Besan Chilla', ln: 'Black Bean Tacos', dn: 'Vegetable Stew', reason: 'Besan (Chickpea flour) is rich in iron.' },
    { day: 'Sun', bf: 'Idli + Sambar', ln: 'Mushroom Masala', dn: 'Quinoa Salad', reason: 'Mushrooms add variety and minerals.' },
  ],
  'non-vegetarian': [
    { day: 'Mon', bf: 'Eggs + Toast + Orange Juice', ln: 'Chicken Salad', dn: 'Fish Curry + Rice', reason: 'Eggs are bioavailable iron.' },
    { day: 'Tue', bf: 'Oatmeal + Berries', ln: 'Minced Meat (Keema)', dn: 'Lentil Soup', reason: 'Red meat has heme iron (best type).' },
    { day: 'Wed', bf: 'Chicken Sandwich', ln: 'Spinach & Egg Curry', dn: 'Grilled Fish', reason: 'Fish provides easy iron.' },
    { day: 'Thu', bf: 'Smoothie + Boiled Egg', ln: 'Chicken Stir-fry', dn: 'Bean Stew', reason: 'Mixing meat and beans boosts absorption.' },
    { day: 'Fri', bf: 'Scrambled Eggs', ln: 'Mutton Curry (Light)', dn: 'Chicken Soup', reason: 'Mutton is very high in iron.' },
    { day: 'Sat', bf: 'Pancakes + Fruit', ln: 'Tuna Salad', dn: 'Roast Chicken', reason: 'Tuna is a convenient iron source.' },
    { day: 'Sun', bf: 'Omelette', ln: 'Fish Fry + Rice', dn: 'Chicken Stew', reason: 'Sunday feast for blood building.' },
  ]
};

export function MealPlan() {
  const { user } = useApp();
  const diet = user?.diet || 'non-vegetarian';
  const plan = MEAL_PLANS[diet];
  const [selectedDay, setSelectedDay] = useState(0);

  const today = plan[selectedDay];

  return (
    <Card className="mb-20"> {/* Margin bottom for scroll */}
      <CardTitle>Weekly Meal Plan</CardTitle>
      
      <div className="flex overflow-x-auto gap-2 mb-4 pb-2 no-scrollbar">
        {plan.map((p, i) => (
          <button
            key={p.day}
            onClick={() => setSelectedDay(i)}
            className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${i === selectedDay ? 'bg-red-500 text-white shadow-md' : 'bg-gray-100 text-gray-500'}`}
          >
            {p.day}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        <div className="p-3 bg-red-50 rounded-xl border border-red-100">
          <span className="text-xs font-bold text-red-500 uppercase tracking-wide">Breakfast</span>
          <p className="text-gray-800 font-medium">{today.bf}</p>
        </div>
        <div className="p-3 bg-green-50 rounded-xl border border-green-100">
          <span className="text-xs font-bold text-green-500 uppercase tracking-wide">Lunch</span>
          <p className="text-gray-800 font-medium">{today.ln}</p>
        </div>
        <div className="p-3 bg-indigo-50 rounded-xl border border-indigo-100">
          <span className="text-xs font-bold text-indigo-500 uppercase tracking-wide">Dinner</span>
          <p className="text-gray-800 font-medium">{today.dn}</p>
        </div>
      </div>

      <p className="mt-4 text-xs text-gray-500 italic bg-gray-50 p-2 rounded-lg">
        💡 {today.reason}
      </p>
    </Card>
  );
}
