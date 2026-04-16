// 1. Map, Filter, and Reduce
// These are Higher-Order Functions in JavaScript. They operate on an array and take a callback function as an argument to process each element.

/*
A. Map (.map())
Purpose: Creates a new array by transforming every element in the original array. The resulting array will always have the same length as the original.

Syntax: array.map((element, index, array) => { ... })          */

// Scenario 1: Basic Transformation Double every number in an array.   
const nums = [1, 2, 3, 4];
const doubled = nums.map((num) => num * 2);

console.log(doubled); // [2, 4, 6, 8]


// Scenario 2: Extracting Data from Objects You have a list of users, and you only want their names.
const users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 30 }
];

const names = users.map((user) => user.name);

console.log(names); // ["Alice", "Bob"]


// Scenario 3: Using the Index Modify elements based on their position.
const nums2 = [10, 20, 30];
const withIndex = nums2.map((num, i) => num + i); 
// 10+0, 20+1, 30+2

console.log(withIndex); // [10, 21, 32]



/* B. Filter (.filter())
Purpose: Creates a new array containing only elements that pass a specific condition (return true). The resulting array can have a smaller length than the original.

Syntax: array.filter((element, index, array) => { ... })        */


// Scenario 1: Basic Filtering Keep only even numbers.     
const nums3 = [1, 2, 3, 4, 5];
const evens = nums3.filter((num) => num % 2 === 0);

console.log(evens); // [2, 4]


// Scenario 2: Filtering Objects Get a list of active users only.
const users2 = [
  { name: "Alice", active: true },
  { name: "Bob", active: false },
  { name: "Charlie", active: true }
];

const activeUsers = users2.filter((user) => user.active);

console.log(activeUsers); 
// [{ name: "Alice", active: true }, { name: "Charlie", active: true }]


// Scenario 3: Removing Falsy Values Clean an array of invalid data like null, undefined, or 0.
const mixed = [1, 0, "Hello", null, undefined, false];
const truthy = mixed.filter(Boolean); // Shorthand for value => Boolean(value)

console.log(truthy); // [1, "Hello"]
/* In JavaScript, Boolean is a built-in function that converts anything you give it into true or false.
Falsy Values (Convert to false): 0, "" (empty string), null, undefined, false, NaN.
Truthy Values (Convert to true): Everything else (e.g., 1, "Hello", [], {}).

When you write .filter(Boolean), you are passing the Boolean function itself as the callback. It is exactly the same as writing this:

const truthy = mixed.filter(item => Boolean(item));

// Short version (Passing the function directly)
const truthy = mixed.filter(Boolean);                     */



/* C. Reduce (.reduce())
Purpose: Reduces an array to a single value. This value can be a number, a string, an object, or even a new array. It is the most powerful of the three.

Syntax: array.reduce((accumulator, current, index, array) => { ... }, initialValue)                     */


// Scenario 1: Sum or Product (Aggregation) Calculate the total of all numbers.
const nums4 = [1, 2, 3, 4];

const sum = nums4.reduce((acc, curr) => {
  return acc + curr;
}, 0); // 0 is the initial value of 'acc'

console.log(sum); // 10


// Scenario 2: Flattening an Array Convert a 2D array into a 1D array.
const matrix = [[1, 2], [3, 4], [5, 6]];

const flat = matrix.reduce((acc, curr) => {
  return acc.concat(curr); // merges [1,2] with [3,4]...
}, []);

console.log(flat); // [1, 2, 3, 4, 5, 6]

// OR
const flat2 = matrix.reduce((acc, curr) => {
  acc.push(...curr);  // not return acc.push(...curr), if we do that, it will return the lenght of the array after the first iteration, for next iteration we would do .push for that length which is a number, so, it will throw an error.
  return acc;
}, []);

console.log(flat2);


// Scenario 3: Counting Frequency (Hash Map) Count how many times each item appears.
const fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];

const count = fruits.reduce((acc, fruit) => {
  if (acc[fruit]) {
    acc[fruit] += 1;
  } else {
    acc[fruit] = 1;
  }
  return acc;
}, {}); // Initial value is an empty object {}

console.log(count); 
// { apple: 3, banana: 2, orange: 1 }


// Scenario 4: Grouping Data (Very Common) Group people by age.
const people = [
  { name: "Alice", age: 20 },
  { name: "Bob", age: 20 },
  { name: "Charlie", age: 25 }
];

const grouped = people.reduce((acc, person) => {
  const age = person.age;
  if (!acc[age]) acc[age] = []; // Create array if key doesn't exist
  acc[age].push(person);
  return acc;
}, {});

console.log(grouped);
/* Output:
{
  20: [{Alice...}, {Bob...}],
  25: [{Charlie...}]
}
*/




// For the following polyfill implementations, refer to 2_PrototypesAndPolyfills.js for context on prototypes and polyfills.



/* Part 1: What exactly is a Callback?
A callback is a function that you define, but you don't call it yourself. Instead, you give it to another function (like map or filter), and that function calls it for you.
(In JavaScript, functions are "first-class citizens," meaning they can be treated just like variables (numbers, strings, etc.). You can pass them around.)

Think of it as a contract:
1. You (The User): Define the logic (e.g., "multiply by 2").
2. The Array Method (The Polyfill): execute that logic on every single item in the list.

The "Handshake"
To understand callback(this[i], i, this), you must look at two sides: the Definition (what you write) and the Execution (what the polyfill does).*/

/* A. Polyfill for Map (.myMap)
Goal: Transform every element in an array and return a new array of the same size.

The Logic:
1. Create an empty array (output).
2. Loop through every index of the original array (this).
3. Run the callback function on the current element (this[i]).
4. Push the result of that callback into output.
5. Return output.              */
Array.prototype.myMap = function(callback) {
  const output = []; // Step 1
  for (let i = 0; i < this.length; i++) { // Step 2
    // Step 3: We run the user's function.
    // We give it the current item (this[i])
    const result = callback(this[i], i, this);
    
    // Step 4: Store the result
    output.push(result);
  }
  return output; // Step 5
};


// Side A: The User's Code (Definition) You write a function that expects specific inputs (arguments).
// You define this function:
const myLogic = (item, index) => { 
  return item * 2; 
};
// You pass it to map:
[10, 20].myMap(myLogic);
// Side B: The Polyfill Code (Execution) The polyfill receives your function as a variable named callback. It then executes it inside a loop.
// Inside the polyfill
// 'this' is [10, 20]
// 'i' is the loop counter (0, then 1)

// When i = 0:
// callback(10, 0, [10, 20]); 
// This effectively runs: myLogic(10, 0)

/* When we write a polyfill for Array methods, we are attaching a new function to Array.prototype. inside this function:
=> "this" refers to the array the method is called on.
=> "callback" refers to the function the user passed in.       */


// Test
const arr = [1, 2, 3];
const doubled2 = arr.myMap((num) => num * 2); /*  Here only one argument is being passed to the callback() function in the above .myMap prototype but no problem because 

Because JavaScript is very forgiving when it comes to function arguments.
  -> If you pass more arguments to a function than it asks for, JavaScript simply ignores the extra ones.
  -> If you pass fewer arguments, the missing ones just become undefined.                 */
console.log(doubled2); // [2, 4, 6]


/* B. Polyfill for Filter (.myFilter)
Goal: Create a new array containing only elements where the callback returns true.

The Logic:

1. Create an empty array (output).
2. Loop through every index of the original array (this).
3. Run the callback function on the current element.
4. Condition: If the callback returns true, push the element (this[i]) into output. If it returns false, do nothing.
5. Return output                    */
Array.prototype.myFilter = function(callback) {
  const output = []; 
  for (let i = 0; i < this.length; i++) { // Step 2
    // 1. EXECUTE: We run your function.
    // Your function returns true or false (e.g., is num % 2 === 0)
    const isPass = callback(this[i], i, this);

    // 2. DECIDE: If your function said "true", we keep the ORIGINAL item.
    if (isPass === true) { 
      output.push(this[i]);
    }
  }

  return output;
};

// Test
const arr2 = [1, 2, 3, 4];
const evens2 = arr2.myFilter((num) => num % 2 === 0);
console.log(evens2); // [2, 4]


/* C. Polyfill for Reduce (.myReduce)
Goal: Boil down an array to a single value (accumulator).

The Logic:
1. Identify the starting value. If the user provided an initialValue, use it. If not, use the first element of the array as the initial value and start looping from the second element.
2. Loop through the array.
3. Run the callback function. The callback needs the current accumulator and the current element.
4. Update the accumulator with the result returned by the callback.
5. After the loop finishes, return the final accumulator.              */
Array.prototype.myReduce = function(callback, initialValue) {
  let accumulator = initialValue;
  let startIndex = 0;
  // Scenario: User did NOT provide an initial value
  if (initialValue === undefined) {
    accumulator = this[0]; // Start with the first item
    startIndex = 1;        // Loop starts from the second item
  }

  for (let i = startIndex; i < this.length; i++) {
    // Update the accumulator by running the callback
    // callback(accumulator, currentElement, index, array)
    accumulator = callback(accumulator, this[i], i, this);
  }

  return accumulator;
};

// Test
const arr3 = [1, 2, 3, 4];
const sum2 = arr3.myReduce((acc, curr) => acc + curr, 0);
console.log(sum2); // 10








// "map" vs "forEach"
/* map is for Transformation. It creates and returns a new array.

forEach is for Iteration. It just loops and does something (side effects). It returns nothing (undefined). */

/*  1. Comparison Table

| Feature            | `.map()`                                          | `.forEach()`                                                         |
| ------------------ | ------------------------------------------------- | -------------------------------------------------------------------- |
| **Return Value**   | Returns a **new array** containing transformed    | Returns `undefined`.                                                 |
                       elements. 
| **Chainability**   | **Yes.** You can attach `.filter()` or `.reduce()`| **No.** Since it returns `undefined`, the chain breaks.              |
                       after it. 
| **Original Array** | Does not modify it (immutable approach).          | Does not modify it directly, but often used to mutate external data. |
| **Use Case**       | When you want to convert data .                   | When you want to log data, save to DB, or update the DOM.            |
*/

// 2. Code Examples
/* A. using Map (The "Factory")
Think of map like a factory machine. Raw material goes in, a product comes out.                      */
const nums5 = [1, 2, 3];
// We capture the result in a variable 'doubled'
const doubled3 = nums5.map((num) => num * 2);

console.log(doubled3); // Output: [2, 4, 6]
console.log(nums5);    // Output: [1, 2, 3] (Unchanged)


/* B. using ForEach (The "Worker")
Think of forEach like a worker reading a list. They do the job, but they don't hand you a box of new items at the end.        */
const nums6 = [1, 2, 3];
// If we try to capture the result, we fail
const result = nums6.forEach((num) => {
  // We are just doing an action here
  console.log(num * 2); 
});

console.log(result); // Output: undefined


/* 3. The Chaining Difference
Since map returns an array, you can keep working on it. forEach stops the flow.      */
// ✅ Map Chaining
const nums7 = [1, 2, 3, 4];

const result2 = nums7.map(x => x * 2)      // [2, 4, 6, 8]
.filter(x => x > 5);  // [6, 8]

console.log(result2); // [6, 8]

// // ❌ ForEach Chaining (CRASH)
// const nums8 = [1, 2, 3, 4];

// const result3 = nums8
//   .forEach(x => x * 2) // Returns undefined
//   .filter(x => x > 5); // 🔴 Error: Cannot read property 'filter' of undefined