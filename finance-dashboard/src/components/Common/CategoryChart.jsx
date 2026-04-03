import React from 'react';
import { useApp } from '../../context/AppContext';

export default function CategoryChart({ data }) {
  const { darkMode } = useApp();

  if (!data || data.length === 0) {
    return <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow p-6`}>No data available</div>;
  }

  const total = data.reduce((sum, item) => sum + item.value, 0);
  const colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#C9CBCF'];

  return (
    <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow p-6`}>
      <h2 className="text-xl font-bold mb-6">Spending by Category</h2>
      <div className="space-y-4">
        {data.slice(0, 7).map((item, index) => {
          const percentage = (item.value / total) * 100;
          return (
            <div key={index}>
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: colors[index % colors.length] }}
                  />
                  <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    {item.name}
                  </span>
                </div>
                <span className={`text-sm font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-900'}`}>
                  ${item.value.toLocaleString()}
                </span>
              </div>
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-2 overflow-hidden`}>
                <div
                  className="h-full bg-blue-500 transition-all"
                  style={{
                    width: `${percentage}%`,
                    backgroundColor: colors[index % colors.length]
                  }}
                />
              </div>
              <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'} mt-1`}>
                {percentage.toFixed(1)}%
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
