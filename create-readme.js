const fs = require('fs');
const path = require('path');

const baseDir = 'C:\\Zorvyn\\finance-dashboard';

const readmeContent = `# Finance Dashboard

A modern, interactive finance dashboard built with React for tracking personal financial activity.

![Finance Dashboard](https://img.shields.io/badge/React-18.2.0-blue)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4.0-38bdf8)
![Vite](https://img.shields.io/badge/Vite-5.0.8-646CFF)

## 📸 Features

- **Dashboard Overview**: Visual summary with balance, income, expenses, and savings rate
- **Interactive Charts**: Line chart for balance trends and pie chart for spending breakdown
- **Transaction Management**: Add, edit, filter, and search transactions
- **Role-Based Access Control**: Switch between Viewer (read-only) and Admin (full access) modes
- **Financial Insights**: Smart analysis of spending patterns and trends
- **Dark Mode**: Toggle between light and dark themes
- **Export Functionality**: Download transactions as CSV
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ and npm installed
- Basic knowledge of React (optional)

### Installation

1. **Clone or download this project**

2. **Install dependencies**
   \`\`\`bash
   cd finance-dashboard
   npm install
   \`\`\`

3. **Start development server**
   \`\`\`bash
   npm run dev
   \`\`\`

4. **Open your browser**
   Navigate to \`http://localhost:3000\`

That's it! The dashboard should now be running with pre-loaded mock data.

## 🏗️ Project Structure

\`\`\`
finance-dashboard/
├── src/
│   ├── components/
│   │   ├── Dashboard/         # Dashboard overview components
│   │   │   ├── SummaryCard.jsx
│   │   │   ├── BalanceTrend.jsx
│   │   │   └── SpendingChart.jsx
│   │   ├── Transactions/      # Transaction management
│   │   │   ├── TransactionList.jsx
│   │   │   ├── TransactionFilters.jsx
│   │   │   └── TransactionModal.jsx
│   │   ├── Insights/          # Financial insights
│   │   │   └── InsightsPanel.jsx
│   │   ├── Layout/            # App layout
│   │   │   ├── Header.jsx
│   │   │   └── Sidebar.jsx
│   │   └── Common/            # Shared components
│   │       ├── RoleSwitcher.jsx
│   │       └── EmptyState.jsx
│   ├── context/
│   │   └── AppContext.jsx     # Global state management
│   ├── data/
│   │   └── mockTransactions.js # Mock data generator
│   ├── utils/
│   │   ├── calculations.js    # Financial calculations
│   │   └── exportCSV.js       # Export functionality
│   ├── App.jsx                # Main app component
│   ├── main.jsx               # React entry point
│   └── index.css              # Global styles
├── package.json
├── vite.config.js
└── tailwind.config.js
\`\`\`

## 🎯 Core Requirements Implementation

### 1. Dashboard Overview ✅
- **Summary Cards**: Shows Total Balance, Income, Expenses, and Savings Rate
- **Time-Based Visualization**: Line chart showing 6-month income/expense trend
- **Categorical Visualization**: Pie chart breaking down spending by category

### 2. Transactions Section ✅
- **Transaction Display**: Shows date, amount, category, and type
- **Filtering**: Filter by category, type (income/expense), and date range
- **Search**: Search transactions by description
- **Sorting**: Sort by date or amount

### 3. Role-Based UI ✅
- **Viewer Role**: Can only view data (no edit/delete/add buttons)
- **Admin Role**: Full access to add, edit, and delete transactions
- **Role Switcher**: Toggle in the header to switch between roles

### 4. Insights Section ✅
- **Top Spending Category**: Highlights category with highest expenses
- **Month-over-Month Comparison**: Shows spending trend vs previous month
- **Top 5 Expenses**: Lists the largest individual transactions
- **Savings Rate**: Calculates percentage of income saved

### 5. State Management ✅
- **React Context API**: Manages transactions, filters, theme, and user role
- **Local Storage**: Persists data, theme preference, and role across sessions
- **Centralized State**: All components access shared state through context

### 6. UI & UX ✅
- **Clean Design**: Modern, professional interface with Tailwind CSS
- **Responsive**: Mobile-first design with breakpoints for all screen sizes
- **Empty States**: Graceful handling of no data scenarios
- **Loading States**: Smooth transitions and interactions

## 🌟 Optional Enhancements Implemented

- ✅ **Dark Mode**: Full dark theme support with toggle
- ✅ **Data Persistence**: Local storage for transactions and preferences
- ✅ **Export to CSV**: Download transaction history
- ✅ **Smooth Animations**: Transitions on hover, modal open/close
- ✅ **Advanced Filtering**: Multiple filter combinations
- ✅ **Responsive Charts**: Charts adapt to screen size

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI framework |
| Vite | Build tool and dev server |
| Tailwind CSS | Styling and responsive design |
| Recharts | Chart visualizations |
| Lucide React | Icon library |
| date-fns | Date formatting and manipulation |
| Context API | State management |

## 💡 Key Design Decisions

### State Management
Chose **React Context API** over Redux/Zustand because:
- Project scope doesn't require complex state orchestration
- Context API is built-in and reduces dependencies
- Simpler for this use case while remaining scalable

### Styling Approach
Used **Tailwind CSS** because:
- Rapid development with utility classes
- Built-in responsive design utilities
- Dark mode support out of the box
- Smaller bundle size compared to component libraries

### Data Persistence
Implemented **Local Storage** because:
- No backend required for demo
- Data persists across sessions
- Easy to implement and debug
- Simulates real-world data persistence

## 🎨 Design Highlights

- **Color Scheme**: Professional blues with semantic colors (green for income, red for expenses)
- **Typography**: System fonts for native feel and fast loading
- **Layout**: Card-based design with clear visual hierarchy
- **Interactions**: Subtle hover effects and smooth transitions
- **Accessibility**: Proper contrast ratios and semantic HTML

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 1024px (md/lg)
- **Desktop**: > 1024px (xl)

## 🔄 Available Scripts

\`\`\`bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
\`\`\`

## 🧪 Testing the Application

### Test Role-Based Access
1. Click the role switcher in the header
2. Switch to "Viewer" - notice Add/Edit/Delete buttons disappear
3. Switch to "Admin" - full functionality restored

### Test Filtering
1. Go to Transactions tab
2. Use the sidebar filters:
   - Search for specific items
   - Filter by category
   - Filter by type (income/expense)
   - Filter by date range
3. Combine multiple filters

### Test Dark Mode
1. Click the moon/sun icon in the header
2. Theme persists across page reloads

### Test Export
1. Click "Export" button in the header
2. CSV file downloads with all transactions

## 📝 Mock Data

The application comes with 60-80 pre-generated transactions covering:
- **Income Categories**: Salary, Freelance, Investment, Other Income
- **Expense Categories**: Food & Dining, Transportation, Shopping, Bills & Utilities, Entertainment, Healthcare, Other
- **Date Range**: Last 6 months
- **Realistic Amounts**: Varied transaction amounts for interesting visualizations

## 🔮 Future Enhancements

Potential features for production version:
- Backend API integration
- User authentication
- Budget setting and tracking
- Receipt upload and OCR
- Multi-currency support
- Recurring transaction templates
- Financial goals tracking
- Email/SMS notifications

## 📄 License

MIT License - feel free to use this project for learning or as a starting point for your own dashboard.

## 👨‍💻 Development Notes

This project was built with attention to:
- **Clean Code**: Well-organized components and utilities
- **Best Practices**: React hooks, proper prop handling, key management
- **Performance**: Efficient rendering and state updates
- **Maintainability**: Clear file structure and naming conventions
- **User Experience**: Intuitive navigation and helpful feedback

---

**Built with ❤️ using React + Vite + Tailwind CSS**
`;

console.log('Creating README...');
fs.writeFileSync(path.join(baseDir, 'README.md'), readmeContent);
console.log('✓ Created: README.md');

console.log('\\n✅ README created successfully!');
console.log('\\nProject is now complete!');
