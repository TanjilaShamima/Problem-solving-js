// two sum

const arr = [1,2,3,4,5,6,7,8,10];
const target = 13;


const twoSum = (arr, n) => {
 for(let i in arr){
   for(let j in arr){
     if(arr[i] + arr[j] === n) return {[i] : arr[i], [j] : arr[j]}
   }
 }

}

console.log(twoSum(arr, target))