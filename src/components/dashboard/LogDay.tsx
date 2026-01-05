"use client";

import { useApp } from "@/context/AppContext";
import { getTodayDateString } from "@/lib/utils";
import { Card, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { calculateScore } from "@/lib/logic";
import { Check, Coffee, Moon, Droplets } from "lucide-react";
import { useState, useEffect } from "react";

export function LogDay({ onComplete }: { onComplete: () => void }) {
  const { user, getLog, updateLog } = useApp();
  const today = getTodayDateString();
  const log = getLog(today);
  
  // Local state for sliders to avoid context thrashing, sync on change
  const [sleep, setSleep] = useState(log.sleep);
  const [water, setWater] = useState(log.water);

  useEffect(() => {
    setSleep(log.sleep);
    setWater(log.water);
  }, [log.sleep, log.water]);

  const handleToggle = (field: keyof typeof log, value: any) => {
    updateLog(today, { [field]: value });
  };

  const handleScore = () => {
    const score = calculateScore({ ...log, sleep, water });
    updateLog(today, { score, sleep, water });
    onComplete();
  };

  return (
    <Card className="mb-6">
      <CardTitle className="text-center">Log Your Day</CardTitle>
      <p className="text-sm text-gray-500 mb-4 text-center">Did you eat these today?</p>
      
      <div className="space-y-3 mb-6">
        <label className="flex items-center p-3 border rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
          <div className={`w-6 h-6 rounded-full border mr-3 flex items-center justify-center ${log.leafyGreens ? 'bg-green-500 border-green-500 text-white' : 'border-gray-300'}`}>
            {log.leafyGreens && <Check size={16} />}
          </div>
          <input type="checkbox" className="hidden" checked={log.leafyGreens} onChange={(e) => handleToggle('leafyGreens', e.target.checked)} />
          <span className="text-gray-700">Leafy Greens (Spinach, Kale)</span>
        </label>

        <label className="flex items-center p-3 border rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
          <div className={`w-6 h-6 rounded-full border mr-3 flex items-center justify-center ${log.beans ? 'bg-green-500 border-green-500 text-white' : 'border-gray-300'}`}>
            {log.beans && <Check size={16} />}
          </div>
          <input type="checkbox" className="hidden" checked={log.beans} onChange={(e) => handleToggle('beans', e.target.checked)} />
          <span className="text-gray-700">Beans / Lentils</span>
        </label>

        <label className="flex items-center p-3 border rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
          <div className={`w-6 h-6 rounded-full border mr-3 flex items-center justify-center ${log.vitaminC ? 'bg-orange-500 border-orange-500 text-white' : 'border-gray-300'}`}>
            {log.vitaminC && <Check size={16} />}
          </div>
          <input type="checkbox" className="hidden" checked={log.vitaminC} onChange={(e) => handleToggle('vitaminC', e.target.checked)} />
          <span className="text-gray-700">Vitamin C (Orange, Lemon)</span>
        </label>

        <label className="flex items-center p-3 border rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
          <div className={`w-6 h-6 rounded-full border mr-3 flex items-center justify-center ${log.ironRich ? 'bg-red-500 border-red-500 text-white' : 'border-gray-300'}`}>
            {log.ironRich && <Check size={16} />}
          </div>
          <input type="checkbox" className="hidden" checked={log.ironRich} onChange={(e) => handleToggle('ironRich', e.target.checked)} />
          <span className="text-gray-700">
            {user?.diet === 'vegetarian' ? 'Fortified Cereal / Dates' : 'Red Meat / Eggs / Fish'}
          </span>
        </label>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Drinks</label>
        <div className="grid grid-cols-3 gap-2">
          {['tea', 'coffee', 'none'].map((d) => (
            <button
              key={d}
              onClick={() => handleToggle('drink', d)}
              className={`p-2 rounded-lg text-sm border ${log.drink === d ? 'bg-red-50 border-red-500 text-red-700' : 'border-gray-200 text-gray-600'}`}
            >
              {d.charAt(0).toUpperCase() + d.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-6 mb-6">
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-gray-700 flex items-center"><Moon size={16} className="mr-2 text-indigo-500"/> Sleep</label>
            <span className="text-sm text-gray-500">{sleep} hrs</span>
          </div>
          <input 
            type="range" 
            min="0" max="12" step="0.5" 
            value={sleep} 
            onChange={(e) => setSleep(parseFloat(e.target.value))}
            className="w-full accent-indigo-500"
          />
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-gray-700 flex items-center"><Droplets size={16} className="mr-2 text-blue-500"/> Water</label>
            <span className="text-sm text-gray-500">{water} glasses</span>
          </div>
          <input 
            type="range" 
            min="0" max="15" step="1" 
            value={water} 
            onChange={(e) => setWater(parseFloat(e.target.value))}
            className="w-full accent-blue-500"
          />
        </div>
      </div>

      <Button onClick={handleScore} className="w-full" size="lg">
        Get My Score
      </Button>
    </Card>
  );
}
