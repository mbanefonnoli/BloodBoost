"use client";

import { useApp } from "@/context/AppContext";
import { getTodayDateString } from "@/lib/utils";
import { Card, CardTitle } from "@/components/ui/Card";
import { getScoreStatus, getDailyTip } from "@/lib/logic";
import { AlertCircle, CheckCircle2 } from "lucide-react";

function Gauge({ score }: { score: number }) {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  
  const { color } = getScoreStatus(score);

  return (
    <div className="relative w-32 h-32 flex items-center justify-center">
      <svg className="transform -rotate-90 w-full h-full">
        <circle
          className="text-gray-200"
          strokeWidth="8"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx="64"
          cy="64"
        />
        <circle
          className={color}
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx="64"
          cy="64"
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className={`text-3xl font-bold ${color}`}>{Math.round(score)}</span>
        <span className="text-xs text-gray-400">/100</span>
      </div>
    </div>
  );
}

export function ScoreView() {
  const { user, getLog } = useApp();
  const today = getTodayDateString();
  const log = getLog(today);
  const { label, color } = getScoreStatus(log.score);
  const tip = getDailyTip(log, user);

  return (
    <Card className="mb-6">
      <div className="flex flex-col items-center mb-6">
        <Gauge score={log.score} />
        <h2 className={`text-xl font-bold mt-2 ${color}`}>{label}</h2>
        <p className="text-sm text-gray-500">Daily Iron Score</p>
      </div>

      <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 mb-6">
        <h4 className="font-semibold text-blue-800 mb-1 flex items-center">
          <AlertCircle size={16} className="mr-2"/> Today's Tip
        </h4>
        <p className="text-sm text-blue-700">{tip}</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <h4 className="text-sm font-semibold text-gray-700 mb-2">Doing Well</h4>
          <ul className="text-sm text-green-600 space-y-1">
            {log.leafyGreens && <li className="flex items-center"><CheckCircle2 size={12} className="mr-1"/> Greens</li>}
            {log.vitaminC && <li className="flex items-center"><CheckCircle2 size={12} className="mr-1"/> Vitamin C</li>}
            {log.sleep >= 7 && <li className="flex items-center"><CheckCircle2 size={12} className="mr-1"/> Sleep</li>}
            {log.water >= 8 && <li className="flex items-center"><CheckCircle2 size={12} className="mr-1"/> Water</li>}
            {(!log.leafyGreens && !log.vitaminC && log.sleep < 7) && <li className="text-gray-400 italic">Start tracking!</li>}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-700 mb-2">Improve</h4>
          <ul className="text-sm text-red-500 space-y-1">
            {log.drink !== 'none' && <li>Limit Tea/Coffee</li>}
            {!log.ironRich && <li>Add Iron Food</li>}
            {!log.vitaminC && <li>Add Citrus</li>}
            {log.sleep < 7 && <li>More Sleep</li>}
          </ul>
        </div>
      </div>
    </Card>
  );
}
