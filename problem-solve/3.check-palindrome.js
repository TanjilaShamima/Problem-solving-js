const str1 = "madam";
const str2 = "hello";

const isPalindrome = (text) => {
    const charArray = text.split('');
    const reverseString = charArray.reverse().join('');
    return text === reverseString;
}

const result1 = isPalindrome(str1);
console.log(`${str1} is palindrome: ${result1}`); // Output: true

const result2 = isPalindrome(str2);
console.log(`${str2} is palindrome: ${result2}`); // Output: false