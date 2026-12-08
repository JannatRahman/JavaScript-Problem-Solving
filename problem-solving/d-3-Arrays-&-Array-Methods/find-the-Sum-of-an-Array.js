/**
 * Description: Write a function sumArray(arr) that returns the sum of all numbers in an array.
 * 
 * Hint: Use reduce() or a for loop.
 */
// loop
function sumArray(arr){
   let count = 0;
  for(let i= 0; i < arr.length; i++){
    count += arr[i];
  }
  return count;
}
console.log(sumArray([1, 2, 3, 4, 5]));


// reduce()
function sumArray(arr){
  const result = arr.reduce
  ((acc, currentValue) => {

   acc += currentValue
   return acc;
  }, 0)
  
 return result;
}

console.log(sumArray([1, 2, 3, 4, 5]));