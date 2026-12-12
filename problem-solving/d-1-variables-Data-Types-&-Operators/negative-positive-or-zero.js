/**
 * Description: Write a function checkSign(n) that returns 'positive', 'negative', or 'zero' based on the value of n.
 * 
 * Approach:Use if-else if-else statements.
 */
// Input: -5  → Output: 'negative'Input: 0   → Output: 'zero'

function checkSign(n) {
  if (n < 0){
    return 'negative'}
  else if (n > 0) {
    return 'positive'
  } else{
    return 'zero'
  }
}

console.log(checkSign(-5))
console.log(checkSign(0))
console.log(checkSign(10))