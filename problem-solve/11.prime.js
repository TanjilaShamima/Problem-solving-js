// isprimeOrNot

const isPrimeOrNot = (n) => {
  let count = 0;
  if(n < 2) return false;
  for(let i = 2; i<n; i++){
    if(n%i === 0) count++;
  }
  
  if(count > 0) return false
  else return true;
 
}

const findSeriesOfPrime = (n) => {
  let arr = [];
  
  for(let i = 1; i<=n; i++){
    if(i === 1) arr.push(i);
    else {
      let count = 0;
      for(let j = 2; j < i; j++){
        if(i%j === 0) count++
      }
      if(count === 0 ) arr.push(i);
    }
  }
  return arr;
}

console.log(isPrimeOrNot(17))
console.log(findSeriesOfPrime(100));

// find 6th position prime number
const findNthPrime = (n) => {
  let arr = [];
  let i = 1;
  while(1){
    if(isPrimeOrNot(i)) {
        arr.push(i);
    }
    if(arr.length === n) break;
    i++;
  }
  console.log(arr);
  return arr[n-1];
}

console.log(findNthPrime(6)); // result should be 13 but why give 9