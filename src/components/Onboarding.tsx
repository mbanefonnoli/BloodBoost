"use client";

import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { Card } from "./ui/Card";
import { Button } from "./ui/Button";
import { UserProfile } from "@/types";

export function Onboarding() {
  const { setUser } = useApp();
  const [name, setName] = useState("");
  const [diet, setDiet] = useState<'vegetarian' | 'non-vegetarian'>("non-vegetarian");
  const [lastHb, setLastHb] = useState("");
  const [targetHb, setTargetHb] = useState("");
  const [goal, setGoal] = useState<'improve' | 'maintain'>("improve");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;

    const profile: UserProfile = {
      name,
      diet,
      lastHb: lastHb || undefined,
      targetHb: targetHb || undefined,
      goal,
      onboarded: true
    };
    setUser(profile);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-red-50 p-4">
      <Card className="w-full max-w-md">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-red-600">BloodBoost</h1>
          <p className="text-gray-600">Boost your blood naturally.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">What's your name?</label>
            <input 
              type="text" 
              required
              className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Diet Preference</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                className={`p-3 rounded-xl border ${diet === 'vegetarian' ? 'bg-green-50 border-green-500 text-green-700' : 'border-gray-200 text-gray-600'}`}
                onClick={() => setDiet('vegetarian')}
              >
                Vegetarian
              </button>
              <button
                type="button"
                className={`p-3 rounded-xl border ${diet === 'non-vegetarian' ? 'bg-red-50 border-red-500 text-red-700' : 'border-gray-200 text-gray-600'}`}
                onClick={() => setDiet('non-vegetarian')}
              >
                Non-Veg
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Current Hb</label>
              <input 
                type="number" 
                step="0.1"
                className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
                placeholder="e.g. 11.5"
                value={lastHb}
                onChange={(e) => setLastHb(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Target Hb</label>
              <input 
                type="number" 
                step="0.1"
                className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
                placeholder="e.g. 13.0"
                value={targetHb}
                onChange={(e) => setTargetHb(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Your Goal</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                className={`p-3 rounded-xl border ${goal === 'improve' ? 'bg-red-50 border-red-500 text-red-700' : 'border-gray-200 text-gray-600'}`}
                onClick={() => setGoal('improve')}
              >
                Improve Levels
              </button>
              <button
                type="button"
                className={`p-3 rounded-xl border ${goal === 'maintain' ? 'bg-blue-50 border-blue-500 text-blue-700' : 'border-gray-200 text-gray-600'}`}
                onClick={() => setGoal('maintain')}
              >
                Maintain
              </button>
            </div>
          </div>

          <Button type="submit" className="w-full mt-6" size="lg">
            Start My Journey
          </Button>
          
          <p className="text-xs text-center text-gray-400 mt-4">
            This app does not diagnose or treat medical conditions.
          </p>
        </form>
      </Card>
    </div>
  );
}
