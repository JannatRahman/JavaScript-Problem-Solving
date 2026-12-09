/**
 * Description: Write a function flattenArray(arr) that flattens one level of a nested array.
 * 
 * Hint: Use flat() or reduce() with concat().
 */

//flat()
function flattenArray(arr){
  return arr.flat(1);

}
console.log(flattenArray([1, [2, 3], [4, 5]]));


//reduce()
function flattenArray(arr){
  const result = arr.reduce
  
  ((acc, currentValue) => {
    return acc.concat(currentValue);


  }, []);

  return result;
}

console.log(flattenArray([1, [2, 3], [4, 5]]));