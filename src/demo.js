/**
 * Interactive Demo for metrics.js
 * -------------------------------------
 * Run with: npm run demo
 *
 * Prompts the user step-by-step:
 * 1. Enter ID to find most expensive purchase.
 * 2. Enter ID to find average purchase amount.
 * 3. Displays average items per order across all customers.
 *
 * If sample.json exists in the project root, it will be loaded automatically.
 */

const fs = require('node:fs');
const path = require('node:path');
const readline = require('node:readline');
const {
  mostExpensivePurchase,
  averagePurchaseAmount,
  averageItemsPerOrder
} = require('./metrics');

// Try to load sample.json from the project root
const jsonPath = path.resolve('./sample.json');
let data = null;

try {
  if (!fs.existsSync(jsonPath)) {
    console.error('❌ Error: sample.json not found in project root.');
    process.exit(1);
  }

  const fileContent = fs.readFileSync(jsonPath, 'utf-8');
  data = JSON.parse(fileContent);

  if (!Array.isArray(data)) {
    console.error('❌ Error: sample.json does not contain a valid array.');
    process.exit(1);
  }

  
  console.log('✅ Loaded data from sample.json\n');
} catch (err) {
  console.error('❌ Error reading or parsing sample.json:', err.message);
  process.exit(1);
}
// Currency formatter helper
const fmtCurrency = (n) =>
  typeof n === 'number'
    ? new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(n)
    : String(n);

// Create a readline interface for user input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// --- Step 1: Ask for ID for "Most Expensive Purchase" ---
rl.question('Enter the ID to calculate the most expensive purchase for that ID: ', (id1) => {
  const customerId1 = Number(id1.trim());
  console.log();

  if (isNaN(customerId1)) {
    console.error('❌ Invalid input. Please enter a numeric customer ID.\n');
  } else {
    const mostExpensive = mostExpensivePurchase(data, customerId1);
    console.log('--- Most Expensive Purchase ---');
    if (mostExpensive) {
      console.log(`Amount: ${fmtCurrency(Number(mostExpensive.amount) || 0)}`);
    } else {
      console.log('No data found for this customer.\n');
    }
  }

  console.log();
  // --- Step 2: Ask for ID for "Average Purchase Amount" ---
  rl.question('Enter the ID to calculate the average purchase amount for that ID: ', (id2) => {
    const customerId2 = Number(id2.trim());
    console.log();

    if (isNaN(customerId2)) {
      console.error('❌ Invalid input. Please enter a numeric customer ID.\n');
    } else {
      const avgAmount = averagePurchaseAmount(data, customerId2);
      console.log('--- Average Purchase Amount ---');
      if (avgAmount !== null) {
        console.log(`Customer ID ${customerId2}: ${fmtCurrency(avgAmount)}`);
      } else {
        console.log('No data found for this customer.\n');
      }
    }

    console.log();
    // --- Step 3: Display "Average Items per Order" ---
    console.log('--- Average Items Per Order Across All Orders ---');
    const avgItems = averageItemsPerOrder(data);
    console.log(`Average Items Per Order: ${avgItems ?? 'N/A'}`);

    rl.close();
  });
});
