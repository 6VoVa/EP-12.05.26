// #1

function celsiusToFahrenheit(celsius) {
return (celsius * 1.8) + 32;
}

console.log(celsiusToFahrenheit(0));
console.log(celsiusToFahrenheit(25));

// #2

function isPrime(n) {
if (n <= 1) {
return false;
  }

for (let i = 2; i < n; i++) {
if (n % i === 0) {
return false;
    }
  }

return true;
}

console.log(isPrime(7));
console.log(isPrime(10));
console.log(isPrime(2));

// #3

function doubleArray(arr) {
    return arr.map(num=> num*2)
}
console.log(doubleArray([2]))
console.log(doubleArray([4]))
console.log(doubleArray([6]))

// #4
function countOccurrences(arr, value) {
  let count = 0;  
  for (let i=0; i < arr.length; i++){
    if (arr[i] === value){
        count++;
    }
  }
  return count;
}
console.log(countOccurrences([1,2,2,3,4,6,2], 2))
console.log(countOccurrences(['a', 'b', 'a', 'c'], 'a'))

// #5

function getObjectKeys(obj) {
  return Object.keys(obj);
}
console.log(getObjectKeys({ name: 'Alice', age: 25 }));
console.log(getObjectKeys({ a: 1, b: 2, c: 3 }));

// #6
function mergeObjects(obj1, obj2) {
  return { ...obj1, ...obj2 };
}

// Example
console.log(mergeObjects({ a: 1, b: 2 }, { b: 3, c: 4 }));
// { a: 1, b: 3, c: 4 }