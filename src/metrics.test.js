const {
  mostExpensivePurchase,
  averagePurchaseAmount,
  averageItemsPerOrder
} = require('./metrics');

describe('metrics.js', () => {
  const data = [
    {
      name: 'A', id: 1, email: 'a@example.com',
      orders: [
        { orderId: 1, amount: 100, itemLines: [{ itemId: 1, quantity: 1 }] },
        { orderId: 2, amount: 300, itemLines: [{ itemId: 1, quantity: 2 }, { itemId: 2, quantity: 3 }] }
      ]
    },
    {
      name: 'B', id: 2, email: 'b@example.com',
      orders: [
        { orderId: 3, amount: 50, itemLines: [] }
      ]
    }
  ];

  test('mostExpensivePurchase returns highest-value order for a customer', () => {
    const order = mostExpensivePurchase(data, 1);
    expect(order).toBeTruthy();
    expect(order.orderId).toBe(2);
  });

  test('averagePurchaseAmount computes mean for a customer', () => {
    expect(averagePurchaseAmount(data, 1)).toBeCloseTo(200, 5);
  });

  test('averageItemsPerOrder averages item quantities across all orders', () => {
    expect(averageItemsPerOrder(data)).toBeCloseTo(2, 5);
  });
});
