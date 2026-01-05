"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { UserProfile, DailyLog, HbRecord } from '@/types';
import { getTodayDateString } from '@/lib/utils';

interface AppContextType {
  user: UserProfile | null;
  logs: Record<string, DailyLog>;
  hbRecords: HbRecord[];
  setUser: (user: UserProfile) => void;
  updateLog: (date: string, log: Partial<DailyLog>) => void;
  addHbRecord: (record: HbRecord) => void;
  getLog: (date: string) => DailyLog;
  resetData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = 'blood-boost-data';

interface StoredData {
  user: UserProfile | null;
  logs: Record<string, DailyLog>;
  hbRecords: HbRecord[];
}

const defaultLog: DailyLog = {
  date: getTodayDateString(),
  leafyGreens: false,
  beans: false,
  vitaminC: false,
  ironRich: false,
  drink: 'none',
  sleep: 7,
  water: 6,
  score: 0
};

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUserState] = useState<UserProfile | null>(null);
  const [logs, setLogs] = useState<Record<string, DailyLog>>({});
  const [hbRecords, setHbRecords] = useState<HbRecord[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed: StoredData = JSON.parse(stored);
        setUserState(parsed.user);
        setLogs(parsed.logs || {});
        setHbRecords(parsed.hbRecords || []);
      } catch (e) {
        console.error("Failed to load data", e);
      }
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    const data: StoredData = { user, logs, hbRecords };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [user, logs, hbRecords, loaded]);

  const setUser = (u: UserProfile) => {
    setUserState(u);
  };

  const updateLog = (date: string, updates: Partial<DailyLog>) => {
    setLogs(prev => {
      const existing = prev[date] || { ...defaultLog, date };
      return {
        ...prev,
        [date]: { ...existing, ...updates }
      };
    });
  };

  const addHbRecord = (record: HbRecord) => {
    setHbRecords(prev => [...prev, record].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()));
  };

  const getLog = (date: string) => {
    return logs[date] || { ...defaultLog, date };
  };

  const resetData = () => {
    setUserState(null);
    setLogs({});
    setHbRecords([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <AppContext.Provider value={{ user, logs, hbRecords, setUser, updateLog, addHbRecord, getLog, resetData }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
