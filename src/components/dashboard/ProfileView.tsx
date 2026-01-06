"use client";

import { useApp } from "@/context/AppContext";
import { Card, CardTitle } from "@/components/ui/Card";
import { useState } from "react";
import { UserProfile } from "@/types";

export function ProfileView() {
  const { user, setUser, resetData } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<UserProfile>(user || {
    name: '',
    diet: 'non-vegetarian',
    lastHb: '',
    targetHb: '',
    goal: 'improve',
    onboarded: true
  });

  const handleSave = () => {
    setUser(formData);
    setIsEditing(false);
  };

  const handleChange = (field: keyof UserProfile, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (!user) return null;

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex justify-between items-center mb-4">
          <CardTitle>My Profile</CardTitle>
          <button 
            onClick={() => isEditing ? handleSave() : setIsEditing(true)}
            className={`text-sm font-bold px-4 py-2 rounded-lg transition-colors ${
              isEditing 
                ? 'bg-red-500 text-white shadow-md' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {isEditing ? 'Save' : 'Edit'}
          </button>
        </div>

        <div className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Name</label>
            {isEditing ? (
              <input 
                type="text" 
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className="w-full p-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            ) : (
              <p className="text-lg font-medium text-gray-800">{user.name}</p>
            )}
          </div>

          {/* Diet */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Diet</label>
            {isEditing ? (
              <div className="flex gap-2">
                {['vegetarian', 'non-vegetarian'].map((d) => (
                  <button
                    key={d}
                    onClick={() => handleChange('diet', d)}
                    className={`flex-1 py-2 rounded-lg text-sm font-medium border ${
                      formData.diet === d
                        ? 'bg-red-50 border-red-200 text-red-700'
                        : 'bg-white border-gray-200 text-gray-600'
                    }`}
                  >
                    {d === 'vegetarian' ? 'Vegetarian' : 'Non-Veg'}
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-lg font-medium text-gray-800 capitalize">{user.diet}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Last Hb */}
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Last Hb (g/dL)</label>
              {isEditing ? (
                <input 
                  type="number" 
                  step="0.1"
                  value={formData.lastHb || ''}
                  onChange={(e) => handleChange('lastHb', e.target.value)}
                  className="w-full p-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              ) : (
                <p className="text-lg font-medium text-gray-800">{user.lastHb || 'Not set'} <span className="text-sm text-gray-500">g/dL</span></p>
              )}
            </div>

            {/* Target Hb */}
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Target Hb (g/dL)</label>
              {isEditing ? (
                <input 
                  type="number" 
                  step="0.1"
                  value={formData.targetHb || ''}
                  onChange={(e) => handleChange('targetHb', e.target.value)}
                  className="w-full p-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              ) : (
                <p className="text-lg font-medium text-gray-800">{user.targetHb || 'Not set'} <span className="text-sm text-gray-500">g/dL</span></p>
              )}
            </div>
          </div>

          {/* Goal */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Goal</label>
            {isEditing ? (
              <div className="flex gap-2">
                {['improve', 'maintain'].map((g) => (
                  <button
                    key={g}
                    onClick={() => handleChange('goal', g)}
                    className={`flex-1 py-2 rounded-lg text-sm font-medium border ${
                      formData.goal === g
                        ? 'bg-red-50 border-red-200 text-red-700'
                        : 'bg-white border-gray-200 text-gray-600'
                    }`}
                  >
                    {g === 'improve' ? 'Improve' : 'Maintain'}
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-lg font-medium text-gray-800 capitalize">{user.goal}</p>
            )}
          </div>
        </div>
      </Card>

      <Card className="border-red-100 bg-red-50">
        <CardTitle className="text-red-700">Danger Zone</CardTitle>
        <p className="text-sm text-red-600 mb-4">Resetting will clear all your logs and data. This cannot be undone.</p>
        <button 
          onClick={() => {
            if (confirm('Are you sure you want to reset all data?')) {
              resetData();
            }
          }}
          className="w-full py-3 bg-white border border-red-200 text-red-600 font-bold rounded-xl hover:bg-red-50 transition-colors"
        >
          Reset All Data
        </button>
      </Card>
      
      <div className="text-center text-xs text-gray-400 pb-8">
        <p>BloodBoost v1.1</p>
        <p>Built for better health.</p>
      </div>
    </div>
  );
}
