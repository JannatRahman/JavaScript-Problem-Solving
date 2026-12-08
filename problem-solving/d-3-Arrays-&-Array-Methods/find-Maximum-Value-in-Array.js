/**
 * Description: Write a function findMax(arr) that returns the largest number in an array without using Math.max().
 * 
 * Hint: Loop through and track the largest value found.
 */
// loop
function findMax(arr){
  let count = arr[0];
  // let count = 0;

  for (let i = 0; i < arr.length; i++){

   if (arr[i] > count) {
   count = arr[i];
   }
  }

  return count;
}

console.log(findMax([3, 1, 7, 2, 9]))
console.log(findMax([9, 12, 3, 2, 71]))