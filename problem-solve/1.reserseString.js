const testString = "hello";



const reversedString = (text) => {
  const charArray = text.split('');
  console.log(charArray); // Output: ['h', 'e', 'l', 'l', 'o']
  for(let i = 0, j = charArray.length - 1; i < j; i++, j--) {
    const temp = charArray[i];
    charArray[i] = charArray[j];
    charArray[j] = temp;
  }
//   const reversedString = charArray.reverse().join('');
//   console.log(reversedString); // Output: "olleh"
  return charArray.join('');
}

const result = reversedString(testString);
console.log(result); // Output: "olleh"


// reverse string and word

const test = "My name is Tanjila Shamima";

const reverseChars = (str) => {
  const strArray = str.split('');
  const reverseArray=[];
  for(let i =0; i<strArray.length; i++){
    reverseArray[strArray.length - 1 - i] = strArray[i];
  }
  
  return reverseArray.join('');
}

const revreseWord = (str) => {
  const strArray = str.split(' ');
  const reverseArray = [];
  for(let i =0; i<strArray.length; i++){
    reverseArray[strArray.length - 1 -i] = strArray[i];
  }
  
  return reverseArray.join(' ');
}

console.log(reverseChars(test));
console.log(revreseWord(test));