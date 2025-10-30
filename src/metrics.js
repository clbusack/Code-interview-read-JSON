/**
 * metrics.js
 * ----------------------------------
 * This file contains three core functions that analyze
 * customer purchase data represented as JSON objects.
 * Each function is fully documented and written for readability.
 */

/**
 * Find the most expensive purchase made by a specified customer.
 * @param {Array} data - Array of customer objects.
 * @param {number} customerId - The ID of the customer to search for.
 * @returns {Object|null} - The order with the highest amount, or null if none found.
 */
function mostExpensivePurchase(data, customerId) {
  // Ensure data is an array
  if (!Array.isArray(data)) return null;

  // Find the target customer using a loop (for clarity)
  let customer = null;
  for (const record of data) {
    if (!record) continue; // Skip invalid entries
    if (record.id === customerId) {
      customer = record;
      break; // Stop once found
    }
  }

  // Validate the customer and their orders
  if (!customer || !Array.isArray(customer.orders) || customer.orders.length === 0) {
    return null;
  }

  // Track the highest-priced order
  let highestOrder = customer.orders[0];
  for (const order of customer.orders) {
    const currentAmount = Number(order.amount) || 0;
    const highestAmount = Number(highestOrder.amount) || 0;
    if (currentAmount > highestAmount) {
      highestOrder = order;
    }
  }

  return highestOrder;
}

/**
 * Calculate the average purchase amount for a specific customer.
 * @param {Array} data - Array of customer objects.
 * @param {number} customerId - The ID of the customer to search for.
 * @returns {number|null} - The average order value, or null if not found.
 */
function averagePurchaseAmount(data, customerId) {
  if (!Array.isArray(data)) return null;

  let customer = null;
  for (const record of data) {
    if (!record) continue;
    if (record.id === customerId) {
      customer = record;
      break;
    }
  }

  if (!customer || !Array.isArray(customer.orders) || customer.orders.length === 0) {
    return null;
  }

  // Sum the order amounts
  let total = 0;
  for (const order of customer.orders) {
    const amount = Number(order.amount) || 0;
    total += amount;
  }

  // Compute the average
  const average = total / customer.orders.length;
  return average;
}

/**
 * Calculate the average number of items purchased per order across all customers.
 * @param {Array} data - Array of customer objects.
 * @returns {number|null} - The average item count per order, or null if no orders exist.
 */
function averageItemsPerOrder(data) {
  if (!Array.isArray(data)) return null;

  // Gather all orders into one flat array
  const allOrders = [];
  for (const customer of data) {
    if (customer && Array.isArray(customer.orders)) {
      for (const order of customer.orders) {
        allOrders.push(order);
      }
    }
  }

  if (allOrders.length === 0) return null;

  // Count total item quantities
  let totalItems = 0;
  for (const order of allOrders) {
    if (!Array.isArray(order.itemLines)) continue;
    for (const line of order.itemLines) {
      const quantity = Number(line.quantity) || 0;
      totalItems += quantity;
    }
  }

  const average = totalItems / allOrders.length;
  return average;
}

// Export functions for external use
module.exports = {
  mostExpensivePurchase,
  averagePurchaseAmount,
  averageItemsPerOrder
};
