const testStr = "i love my country"

const capitalizeFirstLetter = (str) => {
    const charArray = str.split(' ');
    if(charArray.length === 0) return str;
    const capitalizeArray  = charArray.map(word => word.charAt(0).toUpperCase() + word.slice(1));
    return capitalizeArray.join(' ');
}

const result = capitalizeFirstLetter(testStr);
console.log(result); // Output: "I Love My Country"


// Capitalize first letter of each word

const a = "i am tanjila shamima";


const capitalFirstLetter = (str) => {
  const arr = str.split(' ');
  let updatedArr = [];
  for(let i in arr){
    updatedArr[i] = arr[i].charAt(0).toUpperCase()+arr[i].slice(1);
  }
  
  return updatedArr.join(' ')

}

console.log(capitalFirstLetter(a))