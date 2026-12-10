/**
 * Description: Write a function invertObject(obj) that swaps the keys and values of an object.

Hint: Use Object.entries() and reduce().
 */

function invertObject(obj){
  const entries = Object.entries(obj);

  const result = entries.reduce((acc, currentValue) => {
    acc[currentValue[1]] = currentValue[0]
   return acc;
  }, {})
  return result;
 

}


console.log(invertObject({ a: 1, b: 2 }));
