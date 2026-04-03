const { exec } = require('child_process');
const path = require('path');
const fs = require('fs');

console.log('\\n='.repeat(60));
console.log('🚀 FINANCE DASHBOARD - COMPLETE SETUP');
console.log('='.repeat(60));
console.log('\\nThis script will create a fully functional finance dashboard');
console.log('with all components, styling, and features ready to use.\\n');

const scripts = [
  { name: 'Project Structure', file: 'create-project-structure.js' },
  { name: 'Core Components', file: 'create-components.js' },
  { name: 'UI Components', file: 'create-ui-components.js' },
  { name: 'Charts & Filters', file: 'create-charts-transactions.js' },
  { name: 'Transaction Management', file: 'create-transaction-modal.js' },
  { name: 'Insights & Main App', file: 'create-insights-app.js' },
  { name: 'Documentation', file: 'create-readme.js' }
];

let currentStep = 0;

function runNextScript() {
  if (currentStep >= scripts.length) {
    console.log('\\n' + '='.repeat(60));
    console.log('✅ PROJECT SETUP COMPLETE!');
    console.log('='.repeat(60));
    console.log('\\n📂 Project location: C:\\\\Zorvyn\\\\finance-dashboard');
    console.log('\\n📋 Next steps:');
    console.log('   1. cd C:\\\\Zorvyn\\\\finance-dashboard');
    console.log('   2. npm install');
    console.log('   3. npm run dev');
    console.log('\\n🌐 The dashboard will open at: http://localhost:3000');
    console.log('\\n✨ Features included:');
    console.log('   • Dashboard with charts and summaries');
    console.log('   • Transaction management');
    console.log('   • Role-based access control');
    console.log('   • Dark mode');
    console.log('   • Financial insights');
    console.log('   • CSV export');
    console.log('   • Fully responsive design');
    console.log('\\n💡 All data persists in browser local storage');
    console.log('='.repeat(60) + '\\n');
    return;
  }

  const script = scripts[currentStep];
  console.log(\`\\n[\${currentStep + 1}/\${scripts.length}] Running: \${script.name}...\`);

  exec(\`node "\${script.file}"\`, { cwd: 'C:\\\\Zorvyn' }, (error, stdout, stderr) => {
    if (error) {
      console.error(\`❌ Error in \${script.name}:\`, error.message);
      return;
    }
    
    if (stdout) {
      // Only show summary, not all output
      const lines = stdout.trim().split('\\n');
      const lastLine = lines[lines.length - 1];
      if (lastLine.includes('✅')) {
        console.log(lastLine);
      }
    }

    currentStep++;
    runNextScript();
  });
}

// Start the process
runNextScript();
