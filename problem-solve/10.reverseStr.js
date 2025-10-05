// reverse a String
const testStr = " I love my country";


const reverseString = (str) => {
  // return str.split('').reverse().join('');
  const arr = str.split('');
  const reverseArr = new Array(arr.length);
  
  for(let i = arr.length;  i>= 0; i--){
    reverseArr.push(arr[i]);
  }
  
//   for(let i = 0; i<= arr.length; i++){
//     reverseArr[arr.length - 1 - i] = arr [i];
//   }
  
  return reverseArr.join('');
}

console.log(reverseString(testStr));