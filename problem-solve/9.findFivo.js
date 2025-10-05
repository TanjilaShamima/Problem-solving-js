
// Find Fibonacci number at given position

const testN = 5;

const findFibonacci = (n) => {
  if(n <= 1) return n;
  return findFibonacci(n - 1) + findFibonacci(n-2);
}

console.log(findFibonacci(testN));



// fibonacci series

const testNum = 5;

const findFibonacciSeries = (n) => {
  let fibo = [];
  // fibo[0] = 0;
  // fibo[1] = 1;
  for(let i = 0; i<n; i++) {
    if(i <= 1) fibo[i] = i;
    else fibo[i] = fibo[i-1] + fibo[i-2];
  }
  
  return fibo;
}

console.log(findFibonacciSeries(testNum));