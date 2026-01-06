"use client";

import { useApp } from "@/context/AppContext";
import { Card, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { getTodayDateString } from "@/lib/utils";

export function TrendView() {
  const { hbRecords, addHbRecord, user } = useApp();
  const [value, setValue] = useState("");
  const [showInput, setShowInput] = useState(false);

  const handleAdd = () => {
    if (!value) return;
    addHbRecord({
      date: getTodayDateString(),
      value: parseFloat(value)
    });
    setValue("");
    setShowInput(false);
  };

  const lastHb = hbRecords.length > 0 
    ? hbRecords[hbRecords.length - 1].value 
    : (user?.lastHb ? parseFloat(user.lastHb) : 0);
  
  let trendStatus = "Stable";
  let trendColor = "text-gray-600";
  
  if (hbRecords.length >= 2) {
    const prev = hbRecords[hbRecords.length - 2].value;
    if (lastHb > prev) { trendStatus = "Improving"; trendColor = "text-green-600"; }
    else if (lastHb < prev) { trendStatus = "Declining"; trendColor = "text-red-500"; }
  }

  const chartData = hbRecords.length > 0 
    ? hbRecords 
    : (user?.lastHb ? [{date: 'Start', value: parseFloat(user.lastHb)}] : []);

  return (
    <Card className="mb-6">
      <div className="flex justify-between items-center mb-4">
        <CardTitle className="mb-0">Blood Trends</CardTitle>
        <Button size="sm" variant="outline" onClick={() => setShowInput(!showInput)}>
          {showInput ? 'Cancel' : 'Log Hb'}
        </Button>
      </div>

      {showInput && (
        <div className="flex gap-2 mb-4">
          <input 
            type="number" 
            step="0.1" 
            placeholder="g/dL"
            className="flex-1 px-3 py-2 border rounded-xl"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
          <Button size="sm" onClick={handleAdd}>Save</Button>
        </div>
      )}

      <div className="flex items-end mb-4">
        <span className="text-3xl font-bold text-gray-800">{lastHb}</span>
        <span className="text-sm text-gray-500 ml-1 mb-1">g/dL</span>
        <span className={`text-sm font-medium ml-auto ${trendColor}`}>{trendStatus}</span>
      </div>

      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="date" hide />
            <YAxis domain={['dataMin - 1', 'dataMax + 1']} hide />
            <Tooltip />
            <Line type="monotone" dataKey="value" stroke="#ef4444" strokeWidth={3} dot={{r: 4, fill: '#ef4444'}} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {trendStatus === 'Declining' && (
        <div className="mt-4 p-3 bg-red-50 text-red-700 text-sm rounded-xl border border-red-100">
          <strong>Warning:</strong> Your levels are dropping. Consult a doctor if you feel dizzy or tired.
        </div>
      )}
      
      <div className="mt-4 flex gap-2">
         <Button variant="ghost" size="sm" className="flex-1 text-xs">Log Symptoms</Button>
         <Button variant="ghost" size="sm" className="flex-1 text-xs">See Doctor</Button>
      </div>
    </Card>
  );
}
