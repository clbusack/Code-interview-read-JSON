# Coding Assignment - Customer Data Analysis

This project contains three JavaScript functions that analyze customer purchase data stored in JSON format.

## Features

1. **Most Expensive Purchase**
   - Finds the highest-value order for a specific customer ID.

2. **Average Purchase Amount**
   - Calculates the average order amount for a given customer ID.

3. **Average Items per Order**
   - Calculates the average number of items per order across all customers.

All functions are implemented in a readable, loop-based style and handle invalid or missing data gracefully.

---

## Project Structure

```
src/
├── metrics.js        ← Main logic
├── demo.js           ← Interactive console program
└── metrics.test.js   ← Jest unit tests
```

---

## Setup

Install dependencies:

```bash
npm install
```

Run the interactive demo:

```bash
npm run demo
```

Run unit tests:

```bash
npm test
```

---

## Example Console Interaction

```
$ npm run demo
✅ Loaded data from sample.json

Enter the ID to calculate the most expensive purchase for that ID: 1

--- Most Expensive Purchase ---
{ orderId: 101, amount: 250, itemLines: [ ... ] }

Enter the ID to calculate the average purchase amount for that ID: 1

--- Average Purchase Amount ---
Customer ID 1: $200.00

--- Average Items Per Order Across All Orders ---
Average Items Per Order: 2
```

---

## Notes

- Written in **plain JavaScript (Node 18+)**
- No external libraries other than Jest for testing
- Prioritizes **clarity**, **correctness**, and **robustness**
