import React from 'react';
import { useApp } from '../../context/AppContext';

export default function TrendChart({ data }) {
  const { darkMode } = useApp();

  if (!data || data.length === 0) {
    return <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow p-6`}>No data available</div>;
  }

  const maxValue = Math.max(...data.map(d => Math.max(d.income, d.expenses)));
  const scale = 200 / (maxValue || 1);

  return (
    <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow p-6`}>
      <h2 className="text-xl font-bold mb-6">Monthly Trends</h2>
      <div className="overflow-x-auto">
        <div className="flex items-end justify-between gap-4 min-w-max h-64">
          {data.map((month, index) => (
            <div key={index} className="text-center">
              <div className="flex items-end justify-center gap-2 h-48 mb-2">
                <div
                  className="bg-green-500 rounded-t"
                  style={{
                    width: '20px',
                    height: `${month.income * scale}px`,
                    minHeight: '2px'
                  }}
                  title={`Income: $${month.income}`}
                />
                <div
                  className="bg-red-500 rounded-t"
                  style={{
                    width: '20px',
                    height: `${month.expenses * scale}px`,
                    minHeight: '2px'
                  }}
                  title={`Expenses: $${month.expenses}`}
                />
              </div>
              <p className={`text-xs font-semibold ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {month.month}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-center gap-6 mt-6">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-500 rounded"></div>
          <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Income</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-500 rounded"></div>
          <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Expenses</span>
        </div>
      </div>
    </div>
  );
}
