import React from 'react';
import { useApp } from '../../context/AppContext';

export default function BalanceCard({ title, amount, color, icon, isPercentage = false }) {
  const { darkMode } = useApp();
  
  return (
    <div className={`${color} rounded-lg shadow p-6 text-white`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm opacity-90 mb-1">{title}</p>
          <p className="text-3xl font-bold">
            {isPercentage ? amount : typeof amount === 'number' ? `$${Math.abs(amount).toLocaleString()}` : amount}
          </p>
        </div>
        <div className="text-4xl">{icon}</div>
      </div>
    </div>
  );
}
