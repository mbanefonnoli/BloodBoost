"use client";

import { useApp } from "@/context/AppContext";

export function Header() {
  const { user } = useApp();
  
  if (!user) return null;

  return (
    <div className="mb-6 text-center pt-4">
      <h1 className="text-2xl font-bold text-gray-800">Hi, {user.name} 👋</h1>
      <p className="text-gray-500">Let's boost your blood today.</p>
    </div>
  );
}
