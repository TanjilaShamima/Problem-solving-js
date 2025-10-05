// find missing Number
// sorting is not working properly
const test = [3, 2, 4, 5, 8, 6,]; // 7 is missing
// sort value in ascending order [2,3,4,5,6,8]
// result showing [ 2, 2, 4, 5, 6, 6 ]


// const sortArray = (arr) => {
//   const n = arr.length;
//   for (let i = 0; i < n - 1; i++) {; 
//     for (let j = 0; j < n - 1 - i; j++) {
//       if (arr[j] > arr[j + 1]) {
//         const temp = arr[j];
//         arr[j] = arr[j + 1];
//         arr[j + 1] = temp;
//       }
//     }
//   }
//   return arr;
// }

// const findMissingNumber = (arr) => {
// //   const arrLength = arr.length + 1;
// //   const sortArray = arr.sort((a,b) => a - b);
// //   console.log("sortArray", sortArray);
//   for(let i =0; i<arr.length; i++){
//     for(let j =0; j<arr.length; j++){
//       if(arr[j] > arr[j+1]){
//         const temp = arr[j+1];
//         arr[j] = temp
//         arr[j + 1] = arr[j];
//       }
//     }
//   }
  
//     console.log("arr", arr);
  
//     for(let i =0; i<arr.length; i++){
//     for(let j =0; j<arr.length; j++){
//       if(arr[j] < arr[j+1]){
//         const temp = arr[j + 1];
//         arr[j + 1] = arr[j];
//         arr[j] = temp;
//       }
//     }
//   }
  
//   console.log("arr", arr);
//     const n = arr.length;
//   for (let i = 0; i < n - 1; i++) {; 
//     for (let j = 0; j < n - 1 - i; j++) {
//       if (arr[j] > arr[j + 1]) {
//         const temp = arr[j];
//         arr[j] = arr[j + 1];
//         arr[j + 1] = temp;
//       }
//     }
//   }


//   for(let i = 0; i<arrLength; i++){
//     if(sortArray[i] !== ((sortArray[i -1] ? sortArray[i -1]  : 0 ) + 1)) return sortArray[i] - 1;
//   }
// }

const arr = [10, 5, 3, 4, 6, 1, 8, 9, 2]

const findMissingProductId = (arr) => {
  const n = arr.length + 1;
  
  const sort = arr.sort((a, b) => a - b);
  
  
  for(let i = 0; i< n; i++){
    if(sort[i] !== (sort[i - 1] ? sort[i-1] : 0) + 1) {
      return sort[i] -1;
    }
  }
  
}
console.log(findMissingProductId(arr))

// console.log(sortArray(test))