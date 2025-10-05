// countr char

const test = "helllooooajfjdl";

const charCount = (str) => {
  let map = {};
  for(let char in str){
    map[str[char]] = (map[str[char]] || 0) + 1;
  }
  
  return map;
}

//count unique char

const uniqueCharCount = (str) => {
  let map = {};
  for(let char in str){
    map[str[char]] = (map[str[char]] || 0) + 1;
  }
  
  let unique={};
  for(let char in map){
    console.log(char);
    if(map[char] ===1) unique[char] = map[char]
  }
  
  console.log(unique);
  return Object.keys(unique).length;
}

console.log(charCount(test))
console.log(uniqueCharCount(test))