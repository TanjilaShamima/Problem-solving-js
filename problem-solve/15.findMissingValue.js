// find missing Number

const test = [3, 2, 4, 5, 8, 6,];

const findMissingNumber = (arr) => {
  const arrLength = arr.length + 1;
  const sortArray = arr.sort((a,b) => a - b);
  console.log("sortArray", sortArray);
  for(let i = 0; i<arrLength; i++){
    if(sortArray[i] !== ((sortArray[i -1] ? sortArray[i -1]  : 0 ) + 1)) return sortArray[i] - 1;
  }
}

console.log(findMissingNumber(test))