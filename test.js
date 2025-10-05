// const secretHolder = () => {
//     let secret = "JavaScript is awesome";
  
//     return {
//       getSecret: () => {
//         return secret;
//       },
//       setSecret: (newSecret) => {
//         secret = newSecret;
//       }
//     };
//   }
  
//   const holder = secretHolder();
//   console.log(holder.getSecret()); // JavaScript is awesome
//   holder.setSecret("Closures are cool!");
//   console.log(holder.getSecret()); // Closures are cool!

const arr1 = [1, 2, 3, 4, 5, 6]
const arr2 = [2, 3, 4,5, 6, 7]

let arr3 = []

for (let i = 0; i < arr1.length; i++) {
  let found = false;
  for (let j = 0; j < arr2.length; j++) {
    if (arr1[i] === arr2[j]) {
      found = true;
      break;
    }
  }
  if (!found) arr3.push(arr1[i]);
}

// const arr3 = arr1.filter(x => !arr2.includes(x));

console.log(arr3);