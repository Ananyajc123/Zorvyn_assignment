import React from 'react';
import { useApp } from './context/AppContext';
import Dashboard from './components/Dashboard/Dashboard';
import Transactions from './components/Transactions/Transactions';
import Insights from './components/Insights/Insights';
import Navigation from './components/Layout/Navigation';
import Header from './components/Layout/Header';
import './App.css';

export default function App() {
  const { darkMode } = useApp();
  const [currentPage, setCurrentPage] = React.useState('dashboard');

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      <Header />
      <div className="flex">
        <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
        <main className={`flex-1 p-6 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
          {currentPage === 'dashboard' && <Dashboard />}
          {currentPage === 'transactions' && <Transactions />}
          {currentPage === 'insights' && <Insights />}
        </main>
      </div>
    </div>
  );
}
