

const maxCharFound = (str) => {
  let map = {};
  const arrayStr = str.split('');
  for(let i = 0; i<arrayStr.length; i++){
    map[arrayStr[i]] = (map[arrayStr[i]] || 0)  + 1;
  }

//  for(let char in str) {
//     console.log(str[char]);
//     map[str[char]] = (map[str[char]] || 0) + 1;
//  }

  let max = 0; result = ''
  for(let i = 0; i<arrayStr.length; i++){
    if(map[arrayStr[i]] > max) {
      max = map[arrayStr[i]];
      result = arrayStr[i]
    }
  }

// for(let char in map){
//     console.log(char, map[char]);
//     if(map[char] > max) {
//       max = map[char];
//       result = char
//     }
// }

  return result;
}


console.log(maxCharFound("Hello, World!"));



