import React from 'react';
import { useApp } from '../../context/AppContext';

export default function TransactionList({ transactions }) {
  const { darkMode, deleteTransaction, updateTransaction } = useApp();

  const getTypeColor = (type) => {
    return type === 'income' ? 'text-green-600' : 'text-red-600';
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <th className="text-left py-3 px-3 font-semibold">Date</th>
            <th className="text-left py-3 px-3 font-semibold">Description</th>
            <th className="text-left py-3 px-3 font-semibold">Category</th>
            <th className="text-left py-3 px-3 font-semibold">Type</th>
            <th className="text-right py-3 px-3 font-semibold">Amount</th>
            <th className="text-center py-3 px-3 font-semibold">Action</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((txn) => (
            <tr key={txn.id} className={`border-b hover:${darkMode ? 'bg-gray-700' : 'bg-gray-50'} transition ${
              darkMode ? 'border-gray-700' : 'border-gray-200'
            }`}>
              <td className={`py-3 px-3 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                {new Date(txn.date).toLocaleDateString()}
              </td>
              <td className="py-3 px-3 font-medium">{txn.description}</td>
              <td className={`py-3 px-3 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                {txn.category}
              </td>
              <td className="py-3 px-3">
                <span className={`${getTypeColor(txn.type)} font-semibold`}>
                  {txn.type.charAt(0).toUpperCase() + txn.type.slice(1)}
                </span>
              </td>
              <td className={`py-3 px-3 text-right font-semibold ${getTypeColor(txn.type)}`}>
                {txn.type === 'income' ? '+' : '-'}${txn.amount.toFixed(2)}
              </td>
              <td className="py-3 px-3 text-center">
                <button
                  onClick={() => deleteTransaction(txn.id)}
                  className="text-red-500 hover:text-red-700 font-semibold"
                  title="Delete transaction"
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
