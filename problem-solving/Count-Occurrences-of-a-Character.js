/**
 * Description: Write a function countChar(str, char) that returns how many times a character appears in a string.
 * 
 * Hint: Use split(char).length - 1 or a loop.
 */

// loop
function countChar(str, char){
  let count = 0;
  const words = str.split('');

  for(let i = 0; i < words.length; i ++){

    if(words[i] === char){
  
       count ++;
    }
  }
  return count;

}
console.log(countChar('banana', 'a'))

// split
function countChar(str, char){

  const result = str.split(char).length - 1;
  return result;

}
console.log(countChar('banana', 'a'));