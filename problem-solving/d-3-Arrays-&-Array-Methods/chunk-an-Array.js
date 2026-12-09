/**
 * 
Description: Write a function chunkArray(arr, size) that splits an array into chunks of a given size.

Hint: Use a while loop with slice().
 */

function chunkArray(arr, size){
  const result = [];
  let i = 0;
  while(i < arr.length){
    result.push(arr.slice(i, i + size))
    i += size;
   
  }
  return result;

}
console.log(chunkArray([1, 2, 3, 4, 5, 6], 3));
console.log(chunkArray([1, 2, 3, 4, 5, 6, 7], 2));