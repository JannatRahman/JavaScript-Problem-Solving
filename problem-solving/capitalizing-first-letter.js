
/**
 * Description: Capitalize the first letter of every word.
 */

function titleCase(str) {
  const words = str.split(' ');

  const result = words.map((word) => {
    return word[0].toUpperCase() + word.slice(1);
  });

  return result.join(' ');
}

console.log(titleCase("hello world"));
// Output: Hello World
