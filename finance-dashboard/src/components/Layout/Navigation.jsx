import React from 'react';
import { useApp } from '../../context/AppContext';

export default function Navigation({ currentPage, setCurrentPage }) {
  const { darkMode } = useApp();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'transactions', label: 'Transactions', icon: '💳' },
    { id: 'insights', label: 'Insights', icon: '💡' }
  ];

  return (
    <nav className={`w-64 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-r min-h-screen`}>
      <ul className="space-y-2 p-4">
        {navItems.map(item => (
          <li key={item.id}>
            <button
              onClick={() => setCurrentPage(item.id)}
              className={`w-full text-left px-4 py-3 rounded font-medium transition ${
                currentPage === item.id
                  ? 'bg-blue-500 text-white'
                  : darkMode
                  ? 'text-gray-300 hover:bg-gray-700'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <span className="mr-2">{item.icon}</span>
              {item.label}
            </button>
          </li>
        ))}
      </ul>

      <div className={`border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'} p-4 mt-8`}>
        <div className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-600'}`}>
          <p className="font-semibold mb-2">📱 Quick Stats</p>
          <p>Version: 1.0.0</p>
          <p>Status: Active</p>
        </div>
      </div>
    </nav>
  );
}
