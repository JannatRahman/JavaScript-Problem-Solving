/**
 * Description: Write a function isPalindrome(str) that returns true if the string reads the same forwards and backwards.
 * 
Hint: Compare the string to its reverse.
 */

function isPalindrome(str){
  let reversed = str.split('').reverse().join('');

  return str === reversed;
}

console.log(isPalindrome("racecar")); 
console.log(isPalindrome("hello")); 
console.log(isPalindrome("madam")); 
console.log(isPalindrome("level")); 
console.log(isPalindrome("javascript")); 