// contains duplicate

const containsDuplicate = (arr) => {
  const seen = new Set();
  for (let i = 0; i < arr.length; i++) {
    if (seen.has(arr[i])) return true;
    seen.add(arr[i]);
  }
  return false;
}

const testArr = [1, 2, 3, 4, 5, 6, 7, 8, 10, 1];
console.log(containsDuplicate(testArr)); // Output: true
console.log(containsDuplicate([1, 2, 3, 4, 5])); // Output: false