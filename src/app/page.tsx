"use client";

import { useApp } from "@/context/AppContext";
import { Onboarding } from "@/components/Onboarding";
import { LogDay } from "@/components/dashboard/LogDay";
import { ScoreView } from "@/components/dashboard/ScoreView";
import { TrendView } from "@/components/dashboard/TrendView";
import { MealPlan } from "@/components/dashboard/MealPlan";
import { ProfileView } from "@/components/dashboard/ProfileView";
import { Header } from "@/components/dashboard/Header";
import { useState, useEffect } from "react";
import { LayoutDashboard, Activity, Utensils, LineChart, User } from "lucide-react";

export default function Home() {
  const { user } = useApp();
  const [activeTab, setActiveTab] = useState<'log' | 'score' | 'trend' | 'food' | 'me'>('log');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null; // Avoid hydration mismatch

  if (!user) {
    return <Onboarding />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'log':
        return (
          <>
            <Header />
            <LogDay onComplete={() => setActiveTab('score')} />
          </>
        );
      case 'score':
        return <ScoreView />;
      case 'trend':
        return <TrendView />;
      case 'food':
        return <MealPlan />;
      case 'me':
        return <ProfileView />;
      default:
        return <LogDay onComplete={() => setActiveTab('score')} />;
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-white shadow-xl relative pb-20">
      <div className="p-6 pb-24">
        {renderContent()}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-100 flex justify-around p-3 z-50">
        <button 
          onClick={() => setActiveTab('log')}
          className={`flex flex-col items-center p-2 rounded-xl transition-colors ${activeTab === 'log' ? 'text-red-500 bg-red-50' : 'text-gray-400 hover:bg-gray-50'}`}
        >
          <LayoutDashboard size={24} />
          <span className="text-[10px] mt-1 font-medium">Log</span>
        </button>
        <button 
          onClick={() => setActiveTab('score')}
          className={`flex flex-col items-center p-2 rounded-xl transition-colors ${activeTab === 'score' ? 'text-red-500 bg-red-50' : 'text-gray-400 hover:bg-gray-50'}`}
        >
          <Activity size={24} />
          <span className="text-[10px] mt-1 font-medium">Score</span>
        </button>
        <button 
          onClick={() => setActiveTab('trend')}
          className={`flex flex-col items-center p-2 rounded-xl transition-colors ${activeTab === 'trend' ? 'text-red-500 bg-red-50' : 'text-gray-400 hover:bg-gray-50'}`}
        >
          <LineChart size={24} />
          <span className="text-[10px] mt-1 font-medium">Trends</span>
        </button>
        <button 
          onClick={() => setActiveTab('food')}
          className={`flex flex-col items-center p-2 rounded-xl transition-colors ${activeTab === 'food' ? 'text-red-500 bg-red-50' : 'text-gray-400 hover:bg-gray-50'}`}
        >
          <Utensils size={24} />
          <span className="text-[10px] mt-1 font-medium">Food</span>
        </button>
        <button 
          onClick={() => setActiveTab('me')}
          className={`flex flex-col items-center p-2 rounded-xl transition-colors ${activeTab === 'me' ? 'text-red-500 bg-red-50' : 'text-gray-400 hover:bg-gray-50'}`}
        >
          <User size={24} />
          <span className="text-[10px] mt-1 font-medium">Me</span>
        </button>
      </div>
    </div>
  );
}
