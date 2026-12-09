/**
 * Description: Write a function removeDuplicates(arr) that returns a new array with duplicate values removed.
 * 
 * Hint: Use Set or filter() with indexOf()
 */

function removeDuplicates(arr){
  const uniqueValues = new Set(arr)
  const result = [...uniqueValues];

  return result
}
console.log(removeDuplicates([1, 2, 2, 3, 3, 4]));

// filter()

function removeDuplicates(arr){
  const result = arr.filter((value, index) => {
    return arr.indexOf(value) === index;
  
  })
  return result;
}

console.log(removeDuplicates([1, 2, 2, 3, 3, 4]));

