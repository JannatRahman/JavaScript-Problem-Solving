/**
 * Description: Write a function countProperties(obj) that returns the number of properties in an object.

Hint: Use Object.keys().length.
 */

function countProperties(obj){
 return  Object.keys(obj).length;
}
console.log(countProperties({ a: 1, b: 2, c: 3 }));