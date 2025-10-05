## JavaScript DSA Practice – Interview Checklist (বাংলা)

Use this as a roadmap. বাম দিক থেকে ডানে solve করুন, প্রতিটা done হলে টিক দিন।

- Updated: 2025-10-02
- লক্ষ্য: Core → Patterns → Advanced

Summary

- মোট সমস্যা: 70
- Priority 1: 30, Priority 2: 29, Priority 3: 11

### Priority 1 — Core Must‑Do (30)

Strings

- ✅ 1. Reverse a string (word-wise + char-wise)
- ✅ 2. Palindrome (string/number)
- ✅ 3. Count vowels and consonants
- ✅ 4. Valid Anagram (Unicode-safe normalize)
- ✅ 6. Capitalize first letter of each word
- ✅ 7. Reverse words in a sentence (trim, multiple spaces → single)
- [ ] 5. Longest substring without repeating characters (sliding window)

Arrays

- ✅ 8. Two Sum (brute, hashmap)
- ✅ 9. Contains Duplicate (set)
- [ ] 10. Best Time to Buy/Sell Stock (one pass)
- [ ] 11. Maximum Subarray – Kadane
- [ ] 12. Product of Array Except Self (no division)
- [ ] 13. Rotate Array by k (cyclic or reverse trick)
- [ ] 14. Move Zeroes (stable in-place)
- [ ] 15. Merge Intervals
- [ ] 16. Remove duplicates
- [ ] 17. Find missing number in 1…N

HashMap/Counting

- [ ] 18. First non‑repeating char
- [ ] 19. Frequency map of characters/words
- [ ] 20. Max occurring character

Stack/Parentheses

- [ ] 21. Valid Parentheses
- [ ] 22. Next Greater Element (basic)

Searching/Sorting

- [ ] 23. Binary Search (basic + insert position)
- [ ] 24. Sort array of objects by key (e.g., age)
- [ ] 25. Bubble Sort (asc/desc)

Math/Series

- [ ] 26. FizzBuzz
- [ ] 27. GCD/LCM
- [ ] 28. Prime check + prime sieve (basic)
- [ ] 29. Sum/Count of digits; Reverse integer
- [ ] 30. Fibonacci (iterative & recursion)

### Priority 2 — Common Patterns (29)

Sliding Window

- [ ] 31. Max sum subarray of size k (fixed window)
- [ ] 32. Smallest subarray ≥ S (variable window)
- [ ] 33. Longest repeating char replacement (freq + window)

Two Pointers

- [ ] 34. Pair sum in sorted array
- [ ] 35. 3Sum (two‑pointer after sort)
- [ ] 36. Dutch National Flag / Sort Colors (0,1,2)

Recursion / Backtracking

- [ ] 37. Factorial (iterative + recursion)
- [ ] 38. Fibonacci (memoization)
- [ ] 39. Subsets (power set)
- [ ] 40. Permutations of a string/array

Objects & Utilities (JS‑specific)

- [ ] 41. Deep Clone Object (no JSON stringify)
- [ ] 42. Flatten Nested Object (dot/bracket paths)
- [ ] 43. Debounce Function
- [ ] 44. Throttle Function
- [ ] 45. Simple Event Emitter
- [ ] 46. Find all null values in nested object (paths)
- [ ] 47. Merge two complex objects (deep merge + array concat)

Asynchronous JS (Promises • async/await • fetch)

- [ ] 48. Create a Promise that resolves/rejects after delay (setTimeout)
- [ ] 49. Wrap a callback-style API into a Promise (promisify)
- [ ] 50. Fetch data from a public API (GET) and parse JSON
- [ ] 51. Fetch with error handling and retry (exponential backoff)
- [ ] 52. Parallel requests with Promise.all
- [ ] 53. First-finish race with Promise.race
- [ ] 54. All-settled handling with Promise.allSettled
- [ ] 55. Sequential requests with async/await (for-await-of)
- [ ] 56. Timeout wrapper: reject if a Promise takes > X ms
- [ ] 57. Concurrency limit runner (e.g., p-limit style)
- [ ] 58. Cancel fetch with AbortController
- [ ] 59. Debounce async search (typeahead UX)

### Priority 3 — Nice to Have / Advanced (11)

Strings

- [ ] 60. Group Anagrams
- [ ] 61. Run‑Length Encoding (basic compression)
- [ ] 62. Longest Common Prefix

Arrays & Math

- [ ] 63. K closest elements
- [ ] 64. Median of two sorted arrays (explain approach)
- [ ] 65. Power (fast exponentiation)

Search/Sort

- [ ] 66. QuickSort (high‑level idea)
- [ ] 67. MergeSort (high‑level idea)

Extras

- [ ] 68. LRU Cache (basic)
- [ ] 69. Validate Balanced Brackets for multiple types
- [ ] 70. Implement simple memoization helper

---

Tips

- First do Core (Priority 1). Then move to Patterns (Priority 2). Finally touch Advanced (Priority 3).
- প্রতিটা problem এর জন্য: brute → optimize → edge cases লিখুন।
