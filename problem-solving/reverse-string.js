/**
 * Description: Write a function reverseString(str) that returns the reverse of a given string.
 * 
 * Approach: Hint: Use split(''), reverse(), and join('').
 */

function reverseString(str){

  return str.split('').reverse().join('');
}
console.log(reverseString('hello'))