/**
 * Description: Write a function mergeObjects(obj1, obj2) that merges two objects into one. If keys conflict, the second object's values win.
 * 
Hint: Use the spread operator or Object.assign().
 */

//spread operator
function mergeObjects(obj1, obj2){
  const object = {...obj1, ...obj2}
   return object;

}
// console.log(mergeObjects({ a: 1 }, { b: 2 }));

//Object.assign()
function mergeObjects(obj1, obj2){
 return Object.assign({}, obj1, obj2)


}
console.log(mergeObjects({ a: 1 }, { b: 2 }));
