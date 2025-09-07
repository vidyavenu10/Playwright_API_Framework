const fs = require('fs');
const path = require('path');

const resultsDir = path.join(__dirname, 'allure-results');
const envFile = path.join(resultsDir, 'environment.properties');

// Count test results from Allure result files
let passed = 0, failed = 0, skipped = 0, total = 0;

fs.readdirSync(resultsDir).forEach(file => {
  if (file.endsWith('-result.json')) {
    const result = JSON.parse(fs.readFileSync(path.join(resultsDir, file), 'utf8'));
    total++;
    if (result.status === 'passed') passed++;
    else if (result.status === 'failed') failed++;
    else if (result.status === 'skipped') skipped++;
  }
});

// Read existing environment properties
let env = {};
if (fs.existsSync(envFile)) {
  fs.readFileSync(envFile, 'utf8').split('\n').forEach(line => {
    const [key, value] = line.split('=');
    if (key && value) env[key.trim()] = value.trim();
  });
}

// Update summary values
env.Total_API_Requests = total;
env.Passed_Tests = passed;
env.Failed_Tests = failed;
env.Skipped_Tests = skipped;

// Write back to environment.properties
const lines = Object.entries(env).map(([k, v]) => `${k}=${v}`);
fs.writeFileSync(envFile, lines.join('\n'));
console.log('Updated environment.properties with test summary.');
