// Functions in Javascript

// Q1 - What is Fnction Declarations?
function square(num) {
    return num * num;
}
// This is normal function decalaration. This can also be called as function definition or function statement. This is the most common way to define a function in JavaScript.



// Q2 - What is Function Expressions?
// When you store a function in a variable, it is called a function expression.
const square2 = function (num) {
    return num * num;
}
// This function expressions can also be called like just as a normal function is called.
console.log(square2(5)); 



// Q3 - What are First class Functions?
// In JavaScript, functions are first-class citizens. This means that functions can be treated like any other variable. They can be assigned to variables, passed as arguments to other functions, and returned from other functions. Basically everything a variable can do, a function can do as well. This is what makes JavaScript a powerful and flexible language.
function square3(num) {
    return num * num;
}

function displaySquare(fn) {
    console.log("Square is " + fn(5));
}

displaySquare(square3)



// Q4 - What is IIFE (Immediately Invoked Function Expression)?
function square4(num) {
    console.log(num * num);
}
// Normally, if we want to call this function, we would do it like this:
square4(5);

// But if we want to call this function immediately after defining it, we can use an IIFE. An IIFE is a function that is defined and immediately invoked. 
(function square5(num) {
    console.log(num * num);
})(5);




// Q5 - IIFE - O/P Based Question?
(function (x) {
    return (function (y) {
        console.log(x);
    })(2)   
})(1);  // This is a function which is an IIFE which has another function in it which is also an IIFE.
// O/P is not undefined(but the O/P is 1), what we think is that the inner function will not have access to the outer function's variable, but in JavaScript, functions have access to variables in their outer scope(This is called "closure"). So, the inner function can access the variable x from the outer function.



// Q6 - The below is an example of function scope
// The following variables are defined in the global scope
const num1 = 20;
const num2 = 3;
const name = "Chamakh";

// This function is defined in the global scope
function multiply() {
  return num1 * num2;  
}

console.log(multiply()); // 60

// A nested function example
function getScore() {
  const num1 = 2;
  const num2 = 3;

  function add() {
    return `${name} scored ${num1 + num2}`; 
  }

  return add();
}

console.log(getScore()); // "Chamakh scored 5"





// Q7 - Function Scope - O/P Based Question
for(let i = 0; i < 5; i++) {
    setTimeout(function() {
        console.log(i);
    }, i * 1000);
}
for(var i = 0; i < 5; i++) {
    setTimeout(function() {
        console.log(i);
    }, i * 1000);
}

/* Think of setTimeout as a "remind me later" button. It doesn't pause the code; it sends a task to a different part of the browser (the Web APIs) and says: "Hold onto this function for X milliseconds, then put it in the queue to be executed."

Crucially, the loop does not wait for the timer. The loop finishes in a fraction of a millisecond, while the timers are still counting down.

### 1. How `setTimeout` Operates
`setTimeout` does not pause the code. It is an **asynchronous Web API**. When called:
1.  It calculates the delay immediately (e.g., `0 * 1000`, `1 * 1000`).
2.  It starts a timer in the background.
3.  The callback function (the `console.log`) is sent to the **Task Queue** only after the timer expires.
4.  The JavaScript engine will only execute functions from the Task Queue once the main loop (the **Call Stack**) is completely finished.

---

### 2. The `let` Loop (Block Scope)
```javascript
for(let i = 0; i < 5; i++) {
    setTimeout(function() { console.log(i); }, i * 1000);
}
```

    Variable Creation: Because let is block-scoped, JavaScript creates a new memory location for i during every single iteration.

    Closure: Each setTimeout callback creates a closure that points to the specific version of i created for that iteration.

    Execution: Even though the loop finishes before the timers fire, each timer is linked to its own unique variable.

    Final Output: 0, 1, 2, 3, 4 at 1-second intervals.

---

### 3. The `var` Loop (Function Scope)
```javascript
for(var i = 0; i < 5; i++) {
    setTimeout(function() { console.log(i); }, i * 1000);
}
```
    Variable Creation: var is function-scoped. Only one single variable i is created in memory and reused.

    Loop Speed: The loop executes synchronously and finishes almost instantly. By the time it finishes, the shared variable i is equal to 5.

    Closure: All five setTimeout callbacks point to the same memory location for i.

    Execution: When the timers expire (at 0s, 1s, 2s, etc.), they look at the shared variable. Since the loop is already over, they all see the final value of 5.

    Final Output: 5, 5, 5, 5, 5 at 1-second intervals.

---

### 4. Clarification on Timing
You were correct: **The timing is calculated correctly in both cases.**
The expression `i * 1000` is evaluated **as the loop is running**.
* **Iteration 0:** Timer scheduled for $0ms$.
* **Iteration 1:** Timer scheduled for $1000ms$.
* **Iteration 2:** Timer scheduled for $2000ms$.

The difference is only in **what value the callback function sees** when it finally runs. In the `var` version, the "look-up" for `i` happens only when the timer ends, at which point the loop has already modified the shared variable to `5`.               */



// Q8 - Function Hoisting?
functionName(); // Outputs "Roadside Coder", because function hoisting 

function functionName() {
    console.log("Roadside Coder");
}

console.log(x); // Outputs undefined, because variable hoisting. Only the declaration is hoisted, not the initialization.
var x = 5



// Q9 - Function Hoisting - O/P Based Question
var x = 21;

var fun = function () {
    console.log(x);
    var x = 20;
}

fun(); // Outputs undefined, because of variable hoisting. The declaration of x is hoisted to the top of the function, but the initialization is not. So, when console.log(x) is executed, x is undefined.



// Q10 - Params vs Arguments
function square(num1, num2) { // params or parameters
    console.log(num1 * num2);
}

square(5, 6);  // Arguments


function multiply(num1, num2) {
    return num1 * num2;
}
var arr = [5, 6];

multiply(...arr); // here we are using the spread operator to pass the elements of the array as individual arguments to the function. This is a more modern way to pass arguments to a function. 

function multiply2(...nums) { // Here, it is known as spread operator in the function definition, which allows us to pass an arbitrary number of arguments to the function. The ...nums syntax collects all the arguments passed to the function into an array called nums.
    console.log(nums);
}   
var arr2 = [5, 6];




// Q11 - Params vs Arguments - O/P based Question
/* 
const fn = (a, ...numbers, x, y) => {  // This gives an error, because always while using the rest operator, it should be the last parameter or argument in the function definition. So, this is a syntax error.
    console.log(x, y);
};
fn(5, 6, 3, 7); 
*/

const fn = (a, x, y, ...numbers) => {  
    console.log(x, y, numbers);
};
fn(5, 6, 3, 7, 8, 9);




// // Q12 - Callback Function
// // A callback function is a function passed into another function as an argument, which is then invoked inside the outer function to complete some kind of routing or action.
// // Ex - 1
// function greeting(name) {
//     alert('Hello ' + name);
// }

// function processUserInput(callback) {
//     var name = prompt('Please enter your name.');
//     callback(name);
// }

// processUserInput(greeting);

// // Ex - 2
// document.addEventListener('click', function(params) {
    
// });
// // here the second argument is a callback function.



// Q13 - Arrow functions(Normal vs Arrow)

// 1 - Syntax
function squar(num) {
    return num * num;
}

const squareArrow = (num) => {
    return num * num;
}

// 2 - Implicit Return
const squareArrow2 = num => num * num; // Here, we can omit the parentheses around the parameter if there is only one parameter, and we can also omit the curly braces and the return statement for a single expression. This is called implicit return.

// 3 - arguments
function fn2() {
    console.log(arguments); 
}
fn2(1, 2, 3); // outputs [1, 2, 3], because the arguments object is available in regular functions.

const fn2Arrow = () => {
    console.log(arguments); 
}
// fn2Arrow(1, 2, 3); // This gives an error, because the arguments object is not available in arrow functions. Arrow functions do not have their own arguments object; they inherit it from the parent scope.


// 4 - "this" keyword
let obj = {
    name: "Roadside Coder",
    regularFunction: function() {
        console.log(this.name);
    },
    regularArrowFunction: () => {
        console.log(this.name);
    }
};

obj.regularFunction();
obj.regularArrowFunction(); 
// The regular function logs "Roadside Coder" because it has its own "this" context that refers to the object. The arrow function logs undefined because it does not have its own "this" context and inherits it from the global scope, where "name" is not defined.