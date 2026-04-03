# Finance Dashboard Setup Guide

This directory contains scripts and instructions to set up a complete React + Vite finance dashboard project structure.

## Quick Start

### Option 1: Using Batch Script (Windows)
```batch
SETUP_FINANCE_DASHBOARD.bat
```

### Option 2: Using Python Script (Cross-platform)
```bash
python setup_dashboard.py
```

### Option 3: Using the Setup Files Directly
```bash
python setup_project.py
```

## Directory Structure That Will Be Created

```
C:\Zorvyn\finance-dashboard/
├── src/
│   ├── components/
│   │   ├── Dashboard/          # Main dashboard components
│   │   ├── Charts/             # Chart and visualization components
│   │   ├── Portfolio/          # Portfolio management components
│   │   ├── Watchlist/          # Stock watchlist components
│   │   └── Common/             # Shared/common components
│   ├── context/                # React Context files
│   ├── data/                   # Data files and mock data
│   ├── utils/                  # Utility functions
│   ├── hooks/                  # Custom React hooks
│   ├── styles/                 # CSS/SCSS stylesheets
│   ├── App.jsx                # Main App component
│   └── main.jsx               # Entry point
├── public/                     # Static assets
├── package.json               # Project dependencies
├── vite.config.js             # Vite configuration
└── README.md                  # Project documentation
```

## Manual Directory Creation

If the scripts don't work, you can create the structure manually:

1. Create the root directory:
   ```
   C:\Zorvyn\finance-dashboard
   ```

2. Create all subdirectories:
   ```
   src
   src\components
   src\components\Dashboard
   src\components\Charts
   src\components\Portfolio
   src\components\Watchlist
   src\components\Common
   src\context
   src\data
   src\utils
   src\hooks
   src\styles
   public
   ```

## After Directory Creation

Once the directory structure is created:

1. **Navigate to the project**:
   ```bash
   cd C:\Zorvyn\finance-dashboard
   ```

2. **Initialize as a git repository** (optional):
   ```bash
   git init
   ```

3. **Create the configuration files** (see the provided templates)

4. **Install dependencies**:
   ```bash
   npm install
   ```

5. **Start development server**:
   ```bash
   npm run dev
   ```

## Available Scripts

### Development
- `npm run dev` - Start Vite development server
- `npm run dev:ssl` - Start with SSL (if configured)

### Production
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Code Quality
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm run type-check` - Type checking with TypeScript

## Project Modules

### `src/components`
- **Dashboard**: Main dashboard layout and overview
- **Charts**: Data visualization components (line, pie, bar charts)
- **Portfolio**: Portfolio management and tracking
- **Watchlist**: Stock/security watchlist components
- **Common**: Reusable components (header, footer, cards, etc.)

### `src/context`
- Global state management using React Context API
- Auth context, Portfolio context, Market data context

### `src/hooks`
- Custom React hooks for API calls
- useAuth, usePortfolio, useMarketData, etc.

### `src/utils`
- Helper functions for formatting, calculations
- API utility functions

### `src/data`
- Mock data for development
- API response schemas

### `src/styles`
- Global CSS/SCSS files
- Component-specific styles
- Variables and mixins

## Technology Stack

- **Frontend**: React 18
- **Build Tool**: Vite 4
- **Charts**: Chart.js, react-chartjs-2
- **HTTP Client**: Axios
- **Styling**: CSS/SCSS
- **Linting**: ESLint
- **Formatting**: Prettier

## Next Steps

1. Run the setup script to create directories
2. Create `package.json` with dependencies
3. Install dependencies: `npm install`
4. Create `vite.config.js` configuration
5. Create `.eslintrc` configuration
6. Start building components!

## Troubleshooting

### Batch script not working?
- Make sure you're running Command Prompt as Administrator
- Try the Python script instead

### Python script not working?
- Make sure Python 3 is installed and in PATH
- Try running: `python --version` to verify

### Permission denied errors?
- Run as Administrator
- Check folder permissions on C:\Zorvyn\

## Support

For issues or questions, check the main project README in the finance-dashboard folder.
