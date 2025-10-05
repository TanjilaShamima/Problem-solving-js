// remove duplicate

const test = [1,2,3,4,4,5,6,7,8,5,6,8];

const storeUniqueValues = (arr) => {
  let newArr = []
  let found = false;
  for(let i = 0; i<arr.length; i++){
    for(let j =0; j<arr.length; j++){
      if(i !== j && arr[i] === arr[j]) {
        found = true;
        break;
      }
    }
    if(!found) newArr.push(arr[i]);
  }
  
  return newArr;
}

const removeDuplicate = (test) => {
    let newArr = [];

    for(let i = 0; i<test.length; i++){
        if(newArr.includes(test[i])) continue;
        newArr.push(test[i]);
    }
    return newArr;
}

console.log(storeUniqueValues(test));
console.log(removeDuplicate(test));
