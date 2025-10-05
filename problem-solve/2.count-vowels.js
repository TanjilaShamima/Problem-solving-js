const str = "Hello, World!";
const vowels = "aeiouAEIOU";

const countVowels = (text) => {
    let vowelCount = 0;
    let constant = 0;
    for(let char of text) {
        if(vowels.includes(char)) {
            vowelCount++;
        } else if (char.match(/[a-zA-Z]/)) {
            constant++;
        }
    }
    return { vowelCount, constant };
}

const result = countVowels(str);
console.log(`Number of vowels in the string: ${result.vowelCount}`);
console.log(`Number of consonants in the string: ${result.constant}`);


// count vowels and constant

const allVowels="aeiouAEIOU";

const test = "hello. how are you?";

const countVowelConts = (str) => {
  const arr = test.split('');
  const vowels = [];
  const consonant = [];
  for(let i in arr){
   if(arr[i].charCodeAt() >= 65 && arr[i].charCodeAt() <=90 || arr[i].charCodeAt() >= 97 && arr[i].charCodeAt() <=122){
      if(allVowels.includes(arr[i])){
      vowels.push(arr[i]);
    } else {
      consonant.push(arr[i]);
    }
   }
  }
  
  return {vowels, consonant}
}

console.log(countVowelConts(test));



// count vowels and constant

// const allVowels="aeiouAEIOU";

// const test = "hello. how are you?";

const countVowelConsonant = (str) => {
  const arr = str.split('');
  const vowels = [];
  const consonant = [];
  for(let i in arr){
    if(arr[i].match(/[a-zA-Z]/)){
      if(allVowels.includes(arr[i])){
        vowels.push(arr[i]);
      } else {
        consonant.push(arr[i]);
      }
    }
  }
  
  const uniqueVowel = [];
  const uniqueConsonant = [];
  
  
  for(let i = 0; i<vowels.length; i++){
    if(!uniqueVowel.includes(vowels[i])) uniqueVowel.push(vowels[i]);
  }
  
    for(let i = 0; i<consonant.length; i++){
    if(!uniqueConsonant.includes(consonant[i])) uniqueConsonant.push(consonant[i]);
  }
  
  return {vowels, consonant, uniqueVowel, uniqueConsonant}
}

console.log(countVowelConsonant(test));
