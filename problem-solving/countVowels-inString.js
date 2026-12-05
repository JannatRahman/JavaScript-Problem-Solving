/**
 * Description: Write a function countVowels(str) that counts and returns the number of vowels (a, e, i, o, u) in a string.
 * 
 * Approach: Use a loop or match() with a regular expression.
 */

function countVowels(str) {
  let count = 0;

  for (let i = 0; i < str.length; i++) {
    if ('aeiou'.includes(str[i])){

      count++;
    }
  }
  return count;
}

console.log(countVowels("hello"));
console.log(countVowels("javascript"));

// match()

function countVowels(str){

  let vowels = str.match(/[aeiou]/gi)
  return (vowels || []).length;

}
console.log(countVowels("hello"));
console.log(countVowels("javascript"));
console.log(countVowels("sky"));
