// palindrome check 

const checkPalindrom = (str) => {
  const reverseStr = str.toString().split('').reverse().join('');
  
  if(str.toString() === reverseStr) return true
  
  return false
}

// const checkPalindrom = (str) => {
//   const arr = str.split('');
//   const reverseArr = new Array(arr.length);
//   for(let i =0; i<arr.length; i++){
//     reverseArr[arr.length - 1  - i] = arr[i];
//   }
  
//   return reverseArr.join('') === str;
// }

// const checkPalindrom = (str) => {
//   const arr = str.split('');
//   const reverseArr = []
//   for(let i = arr.length - 1; i >= 0; i--){
//     reverseArr.push(arr[i]);
//   }
  
//   return reverseArr.join('') === str;
// }

console.log(checkPalindrom("madam"))




// Palindrom string or number checker


const testNum = 100;
const testStr = "abc";


const checkPalindromOrNot = (str) => {
  const strArr = str.toString().split('');
  const revArray = [];
  
  for(let i = strArr.length - 1; i>=0; i--){
    revArray.push(strArr[i]);
  }
  
  return revArray.join('') === str.toString();
}

console.log(checkPalindromOrNot(testNum));
console.log(checkPalindromOrNot(testStr));