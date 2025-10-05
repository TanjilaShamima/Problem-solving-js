// Best Time to Buy/Sell Stock (one pass)
const prices = [7,1,5,3,6,4];

const maxProfit = (prices) => {
  let minPrice = Infinity;
  let maxProfit = 0;

  for (let price of prices) {
    if (price < minPrice) {
      minPrice = price; // Update the minimum price
    } else if (price - minPrice > maxProfit) {
      maxProfit = price - minPrice; // Update the maximum profit
    }
  }

  return maxProfit;
}

console.log(maxProfit(prices)); // Output: 5
// Explanation: Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5. Note that buying on day 2 and selling on day 1 is not allowed because you must buy before you sell.