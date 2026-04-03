# Finance Dashboard - Project Structure

## Directory Tree

```
C:\Zorvyn\finance-dashboard
│
├── public/
│   ├── index.html              (Main HTML file - to be created)
│   ├── favicon.ico             (To be created)
│   └── assets/                 (Static assets - to be created)
│
├── src/
│   │
│   ├── components/
│   │   ├── Dashboard/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Dashboard.css
│   │   │   └── index.js
│   │   │
│   │   ├── Charts/
│   │   │   ├── LineChart.jsx
│   │   │   ├── PieChart.jsx
│   │   │   ├── BarChart.jsx
│   │   │   └── index.js
│   │   │
│   │   ├── Portfolio/
│   │   │   ├── Portfolio.jsx
│   │   │   ├── PortfolioItem.jsx
│   │   │   ├── Portfolio.css
│   │   │   └── index.js
│   │   │
│   │   ├── Watchlist/
│   │   │   ├── Watchlist.jsx
│   │   │   ├── WatchlistItem.jsx
│   │   │   ├── Watchlist.css
│   │   │   └── index.js
│   │   │
│   │   └── Common/
│   │       ├── Header.jsx
│   │       ├── Footer.jsx
│   │       ├── Navbar.jsx
│   │       ├── Card.jsx
│   │       ├── Button.jsx
│   │       ├── Common.css
│   │       └── index.js
│   │
│   ├── context/
│   │   ├── AuthContext.js      (Authentication state)
│   │   ├── PortfolioContext.js (Portfolio data)
│   │   ├── MarketContext.js    (Market data)
│   │   └── NotificationContext.js
│   │
│   ├── data/
│   │   ├── mockData.js         (Mock API responses)
│   │   ├── constants.js        (App constants)
│   │   └── stocksData.json
│   │
│   ├── utils/
│   │   ├── api.js              (API client setup)
│   │   ├── formatters.js       (Data formatting functions)
│   │   ├── validators.js       (Input validation)
│   │   ├── calculations.js     (Financial calculations)
│   │   └── helpers.js          (General utilities)
│   │
│   ├── hooks/
│   │   ├── useAuth.js          (Authentication hook)
│   │   ├── usePortfolio.js     (Portfolio hook)
│   │   ├── useMarketData.js    (Market data hook)
│   │   ├── useFetch.js         (Generic fetch hook)
│   │   └── useLocalStorage.js  (Local storage hook)
│   │
│   ├── styles/
│   │   ├── index.css           (Global styles)
│   │   ├── variables.css       (CSS variables)
│   │   ├── reset.css           (CSS reset)
│   │   ├── responsive.css      (Media queries)
│   │   ├── animations.css      (Keyframe animations)
│   │   └── themes.css          (Dark/Light themes)
│   │
│   ├── App.jsx                 (Root component)
│   ├── App.css
│   ├── main.jsx                (Entry point)
│   └── index.css
│
├── package.json                (NPM dependencies)
├── vite.config.js              (Vite configuration)
├── .eslintrc.json              (ESLint rules)
├── .prettierrc.json            (Prettier config)
├── .gitignore                  (Git ignore rules)
├── README.md                   (Project documentation)
└── LICENSE

```

## Simplified Structure

```
finance-dashboard/
├── src/
│   ├── components/          ← React Components
│   │   ├── Dashboard/
│   │   ├── Charts/
│   │   ├── Portfolio/
│   │   ├── Watchlist/
│   │   └── Common/
│   ├── context/             ← State Management
│   ├── data/                ← Constants & Mock Data
│   ├── utils/               ← Helper Functions
│   ├── hooks/               ← Custom React Hooks
│   ├── styles/              ← Global Styling
│   ├── App.jsx              ← Main Component
│   └── main.jsx             ← App Entry Point
├── public/                  ← Static Assets
└── Configuration Files
```

## Directory Descriptions

### `src/components/`
Contains all React components organized by feature:
- **Dashboard**: Main dashboard page and layout
- **Charts**: Reusable chart components
- **Portfolio**: Portfolio management features
- **Watchlist**: Stock watchlist features
- **Common**: Shared components used across the app

### `src/context/`
React Context API files for state management:
- Authentication state
- Portfolio data
- Market data
- Global notifications

### `src/data/`
Data files and utilities:
- Mock data for development
- API response schemas
- App constants
- Configuration data

### `src/utils/`
Utility and helper functions:
- API client configuration
- Data formatting helpers
- Input validators
- Financial calculations
- General utility functions

### `src/hooks/`
Custom React hooks:
- Authentication hook
- Portfolio data hook
- Market data hook
- Generic fetch hook
- Local storage hook

### `src/styles/`
Global and component styles:
- Global CSS
- CSS variables for theming
- Responsive design media queries
- Animations and transitions
- Dark/light theme definitions

### `public/`
Static assets:
- HTML entry point (index.html)
- Favicon and logos
- Images and icons
- Other static resources

---

## Component Structure Example

Each component folder typically contains:

```
ComponentName/
├── ComponentName.jsx       (Main component)
├── ComponentName.css       (Component styles)
├── ComponentName.test.jsx  (Unit tests - optional)
└── index.js               (Export file)
```

---

## File Structure After Full Setup

After completing all setup steps, you'll have:

```
Files by Type:
- JSX Components:      ~30-50 files
- CSS/Style files:     ~15-20 files
- Utility files:       ~10-15 files
- Hook files:          ~5-8 files
- Context files:       ~4-5 files
- Config files:        ~5-8 files
- Static assets:       ~10-15 files

Total: ~100-150 files
```

---

## Setup Creates Only:

✓ All directories (14 folders)
✗ Source files (to be created after)
✗ Configuration files (to be created after)

## Next Step After Directory Creation:

1. Create `package.json`
2. Run `npm install`
3. Create configuration files
4. Create source files
5. Run development server

---

## Notes

- Directory names follow standard naming conventions
- Descriptive names make navigation easier
- Modular structure supports scalability
- Easy to add new components
- Clear separation of concerns

---

For detailed setup instructions, see: **DETAILED_SETUP_GUIDE.md**
