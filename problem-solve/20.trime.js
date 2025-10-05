// Reverse words in a sentence (trim, multiple spaces → single)

const reverseWords = (str) => {
  // Trim the string and reduce multiple spaces to a single space
  const trimmed = str.trim().replace(/\s+/g, ' ');
  console.log(trimmed);

  // another way to trim and reduce multiple spaces
    // const trimmed = str.split(' ').filter(word => word !== '').join(' ');
  // Split the string into words, reverse the array, and join back into a string
  return trimmed.split(' ').reverse().join(' ');
}

const testStr = "   Hello   World!  ";
console.log(reverseWords(testStr)); // Output: "World! Hello"


// Reverse words in a sentence (trim, multiple spaces → single)

const a = "i am    tanjila     shamima";


const capitalFirstLetter = (str) => {
  const a = str.split(' ')
  const b = a.filter(word => word !== '')
  const c = b.join(' ');
  console.log(a)
  console.log(b)
  console.log(c)
  
  const trim = str.split(' ').filter(word => word != '').join(' ');
    // const trim = str.split(' ').filter(word => word != '').reverse().join(' ');
  
  return trim;

}

console.log(capitalFirstLetter(a))