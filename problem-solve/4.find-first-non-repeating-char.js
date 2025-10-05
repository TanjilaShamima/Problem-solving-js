const testValue = "swiss";


const findFirstNonRepeatingChar = (str) => {
    const charArray = str.split('');
    for(let i = 0; i < charArray.length; i++) {
        let isRepeating = false;
        for(let j = 0; j < charArray.length; j++) {
            if(i !== j && charArray[i] === charArray[j]) {
                isRepeating = true;
                break;
            }
        }
        if(!isRepeating) {
            return charArray[i];
        }
    }
    return null; // If all characters are repeating
}

const result = findFirstNonRepeatingChar(testValue);
console.log(`First non-repeating character: ${result}`); // Output: "w"