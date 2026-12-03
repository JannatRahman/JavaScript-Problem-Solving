/**
 * Description: Write a function largest(a, b, c) that returns the largest of three numbers.
 * 
 * Approach:Use Math.max() or if-else conditions.
 */

// Input: 3, 7, 5  → Output: 7

function largestUsingMath(a, b, c) {

  return Math.max(a, b, c)

}
console.log(largest(3, 7, 5))
console.log(largest(12, 20, 10))

// if else
function largestUsingIfElse(a, b, c) {
  if (a > b && a > c) {
    return a;

  } else if (b > a && b > c) {
    return b;

  } else
    return c
};
console.log(largest(3, 7, 5));
console.log(largest(10, 4, 8));
console.log(largest(2, 15, 20));  