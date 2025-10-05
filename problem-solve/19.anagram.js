// anagram check

const a = "abcdr";
const b = "bcdar";


const checkAnagramOrNot = (a, b) => {
  if(a.length !== b.length) return false
  const map1 = {};
  const map2 = {};
  
  for(let i in a){
    map1[a[i]] = (map1[a[i]] || 0) + 1;
  }
  
   for(let i in b){
    map2[b[i]] = (map2[b[i]] || 0) + 1;
  }
  
  console.log(map1)
  console.log(map2)
  
  let isAnagram = true;
//   map1Keys = Object.keys(map1);
  for(let key in map1){
    console.log(key, map2[key], map1[key]);
    
    if(map2[key] && map2[key] === map1[key]){
      isAnagram = true;
    }else {
      isAnagram = false;
      break;
    }
  }
  return isAnagram;

}

console.log(checkAnagramOrNot(a, b))