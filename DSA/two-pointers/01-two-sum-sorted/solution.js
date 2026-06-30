/*
PROBLEM: Two Sum II - Input Array Is Sorted

Given a SORTED array of numbers (ascending order) and a target number,
find the indices of two numbers in the array that add up exactly to the target.

Example:
  Input:  arr = [2, 7, 11, 15], target = 9
  Output: [0, 1]   (because arr[0] + arr[1] = 2 + 7 = 9)

PATTERN: Two Pointers

WHY THIS PATTERN WORKS:
  Because the array is SORTED, we can use two pointers - one starting at the
  left end (index 0) and one at the right end (last index) - and move them
  inward based on the sum:

    - If sum is TOO SMALL  -> move left pointer forward  (left++)  to get a bigger number
    - If sum is TOO BIG    -> move right pointer backward (right--) to get a smaller number
    - If sum EQUALS target -> we found our answer

  This works because sorted order GUARANTEES that moving left forward only
  increases values, and moving right backward only decreases values. So every
  move is a proven step toward the target, never a guess.

TIME COMPLEXITY:
  Brute force (check every pair):     O(n^2)  -- roughly n*(n-1)/2 pairs
  Two Pointers (this solution):       O(n)    -- each pointer moves at most n times total

SPACE COMPLEXITY: O(1) -- only using two extra variables (left, right), no extra data structures
*/

function twoSumSorted(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    const sum = arr[left] + arr[right];

    if (sum === target) {
      return [left, right]; // found the pair
    } else if (sum < target) {
      left++; // sum too small -> need a bigger number -> move left forward
    } else {
      right--; // sum too big -> need a smaller number -> move right backward
    }
  }

  return [-1, -1]; // no pair found
}

// Test
console.log(twoSumSorted([2, 7, 11, 15], 9)); // expected: [0, 1]