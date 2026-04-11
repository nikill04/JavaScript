// Q1 : What will be the logged to console?

let count = 0;
(function printCount() {
    if(count === 0) {
        let count = 1;      // Shadowing
        console.log(count); // 1
    }

    console.log(count);     // 0
})();



// Q2 : Write a function that would allow you to do this:(The Below three calls should work)
var addSix = createBase(6);
addSix(10);  // returns 16   
addSix(21);  // returns 27


function createBase(num) {
    return function(innerNum) {
        console.log(innerNum + num);
    }
}



// Q3 : Time Optimization(Using closures to optimize the time of our code)
function find() {
    let a = [];
    for(let i = 0; i < 1000000; i++) {
        a[i] = i * i;   
    }

    return function (index) {
        console.log(a[index]);
    }
}

console.time("6")
find(6)
console.timeEnd("6")
console.time("50")
find(50)
console.timeEnd("50")
console.time("1300")
find(1300)
console.timeEnd("1300")
console.time("2")
find(2)
console.timeEnd("2")

// Now we can optimize the above code by using closures. We can create a closure that will store the array of squares and then we can access it whenever we need to find the square of a number.

const closure = find(); // This will create the array of squares and store it in the closure.
console.time("6")
closure(6) 
console.timeEnd("6")
console.time("50")
closure(50)
console.timeEnd("50")

/* Output:
6: 11.821ms
50: 14.477ms
1300: 11.974ms
2: 15.698ms
36
6: 1.042ms
2500
50: 0.412ms  */

/* 
1. Why find(6) does not throw an error
In many programming languages, if a function is defined to take zero parameters, passing an argument to it will cause an error. JavaScript is different.

JavaScript does not enforce a match between the number of parameters defined and the number of arguments passed. When you call find(6), JavaScript looks at the find function. The find function expects zero parameters (function find() { ... }). When you pass 6 to it, JavaScript simply ignores the 6. It executes the code inside find exactly as if you had called find().

Here is a simpler example to demonstrate this behavior:
function sayHello() {
    console.log("Hello!");
}

sayHello("John"); // Output: "Hello!"
sayHello(1, 2, 3, 4, 5); // Output: "Hello!"



2. What find(6) is actually doing (and not doing)
If you look closely at the console output you provided, there is a very important detail.

Gemini said
It is completely normal to find this confusing when you are just starting with JavaScript. The language has specific rules about how functions handle arguments and memory that are not always obvious at first glance.

Let's break down exactly what is happening in your code step-by-step, addressing your specific questions without using any analogies.

1. Why find(6) does not throw an error
In many programming languages, if a function is defined to take zero parameters, passing an argument to it will cause an error. JavaScript is different.

JavaScript does not enforce a match between the number of parameters defined and the number of arguments passed. When you call find(6), JavaScript looks at the find function. The find function expects zero parameters (function find() { ... }). When you pass 6 to it, JavaScript simply ignores the 6. It executes the code inside find exactly as if you had called find().

Here is a simpler example to demonstrate this behavior:

JavaScript
function sayHello() {
    console.log("Hello!");
}

sayHello("John"); // Output: "Hello!"
sayHello(1, 2, 3, 4, 5); // Output: "Hello!"
In both cases, JavaScript ignores the extra arguments and executes the function without throwing an error.

2. What find(6) is actually doing (and not doing)
If you look closely at the console output you provided, there is a very important detail.

Notice that the numbers 36 and 2500 only appear after the second set of timers. When you run find(6) and find(50), nothing is logged to the console.

Here is the exact sequence of events when you execute find(6):

    1. You call find(6). The 6 is ignored.

    2. The find function runs. It creates an empty array a.

    3. It runs a loop 1,000,000 times, filling the array a with squared numbers. This takes about 11.821 milliseconds.

    4. It reaches the return statement. It returns a new, unexecuted function: function (index) { console.log(a[index]); }.
    
    5. The find function finishes. Because you did not assign the returned function to a variable, the returned function is immediately discarded.
    (the find function is returning the inner function. It does not ignore the return statement. The issue is not with the find function sending the value; the issue is that your code is not catching it.

When a function returns a value, that value is handed back to the exact spot where the function was called. If you do not provide a variable to "catch" and store that returned value, the computer immediately discards it. Let's look at a basic example with numbers to illustrate this:
function getNumber() {
    return 99;
}

getNumber(); // The function runs, and returns 99. But we didn't catch it. The 99 vanishes.

let myNum = getNumber(); // The function runs, returns 99, and we catch it in 'myNum'.
console.log(myNum); // Outputs: 99

Now let's apply this exact same logic to your code:
Calling find(6) directly
find(6);

    1. JavaScript runs find.

    2. The loop runs 1,000,000 times.

    3. find returns the inner function function (index) { ... }.

    4. JavaScript looks at the line of code. There is no let or const to store this returned function.

    5. Because there is no way for you to ever access that function again, JavaScript's built-in cleanup system (called the Garbage Collector) permanently deletes both the inner function and the massive array from the computer's memory.                 )

The code inside the inner function (console.log(a[index])) is never executed during the find(6) call. You are just forcing the computer to build a massive array and then immediately throwing the result away.


3. How const closure = find() works
To understand the second part of your code, you must understand that in JavaScript, functions are treated as values. A function can return another function.

When you execute this line: const closure = find();

Here is the sequence of events:

    1. find() is called.

    2. The empty array a is created.

    3. The loop runs 1,000,000 times, filling array a.

    4. The find function returns the inner function: function (index) { console.log(a[index]); }.

    5. Crucial Step: Instead of throwing this inner function away, you assign it to the variable named closure.

Now, the variable closure holds a reference to that specific inner function. You can think of the variable closure as being exactly equal to:
function (index) {
    console.log(a[index]);
}


4. How closure(6) works (The Closure Concept)
When you write closure(6), you are executing the inner function and passing 6 as the index parameter.
The big question is: How does this inner function know what the array a is? The outer function find() finished running entirely on the previous line. Normally, when a function finishes running, its local variables (like a) are destroyed to free up memory.

This is where Closures come in.

A closure is a specific behavior in JavaScript: when a function is created, it permanently retains access to the variables within its surrounding lexical scope (the variables defined in the outer functions that enclose it).

    1. When find() returns the inner function, JavaScript sees that the inner function relies on the variable a.

    2. Instead of destroying a when find() finishes, JavaScript preserves a in memory.

    3. The returned function (now named closure) holds a permanent, hidden reference to that specific array a.

Therefore, when you call closure(6), it looks up a in its preserved memory, finds the array of 1,000,000 numbers, looks at index 6, and successfully logs 36.


5. Why do find(6) and find(50) take different amounts of time?
You are completely correct: find(6), find(50), and find("hello") all do the exact same thing. They all build the array of 1,000,000 numbers and then return a function.

So why did find(6) take 12.89ms and find(50) take 13.054ms?

The answer is environmental noise. When you measure execution time in a computer using console.time(), the result is almost never the exact same number twice, even for the exact same code. This is because: Background Tasks, Memory Management, CPU Fluctuations
*/



// Q4 : Block scope and setTimeout
// function a1() {
//     for(let i = 0; i < 3; i++) {
//         setTimeout(function log() {
//             console.log(i);
//         }, i * 1000)
//     }
// }
// a1() // 0 1 2

// function a2() {
//     for(var i = 0; i < 3; i++) {
//         setTimeout(function log() {
//             console.log(i);
//         }, i * 1000);
//     }
// }
// a2(); // 3 3 3

//     // How would we print 0 1 2 using var?
// for(var i = 0; i < 3; i++) {
//     function inner(i) {
//         setTimeout(function log() {
//             console.log(i);
//         }, i * 1000);
//     }

//     inner(i)
// } // 0 1 2
// UNCOMMENT ALL THREE BEFORE EXECUTING TO SEE THE OUTPUT
/* 
In JavaScript, var is function-scoped. This means that a variable declared with var is visible everywhere inside the function where it was created. If it is not inside a function, it is globally scoped.

Here is the most critical part of your code:
function inner(i) { // <--- This 'i' changes everything
    setTimeout(function log() {
        console.log(i);
    }, i * 1000);
}

When you define a function with a parameter (like i here), JavaScript creates a brand new, independent local variable for that specific function call.

Even though you named the parameter i (the same name as the loop variable), JavaScript treats them as two completely separate variables. The inner parameter i effectively "shadows" or hides the outer loop variable i.

Step-by-Step Execution
Here is exactly what happens during the loop:

Iteration 1:
    1. The outer loop variable var i is 0.
    2. You call inner(0).
    3. The inner function executes. It creates its own local parameter variable i and sets it to 0.
    4. The setTimeout is created. The closure captures this local parameter variable, freezing the value 0 in memory.

Similarly for iterations 2 & 3.

By the time the loop finishes running, the outer var i has reached 3. However, the three setTimeout callbacks do not care about the outer loop variable anymore. They are looking at the local parameter variables created during their specific function calls, which were safely preserved as 0, 1, and 2.  */

// for(var i = 0; i < 3; i++) {
//     function inner() { // Removed the 'i' parameter here
//         setTimeout(function log() {
//             console.log(i); // Now this points to the outer loop 'i'
//         }, i * 1000);
//     }

//     inner();
// } // Output: 3 3 3



// Q5 : How would you use a closure to create a private counter?
function counter() {
    var _counter = 0;

    function add(increment) {
        _counter += increment;
    }

    function retrieve() {
        return "Counter = " + _counter;
    }

    return {
        add, 
        retrieve,
    };
}

const c = counter();
c.add(5);
c.add(10);
console.log(c.retrieve())
/* The counter() function is demonstrating one of the most powerful uses of closures in JavaScript: Data Privacy (often called the Module Pattern).

Here is the breakdown of what is happening:

    1. The Private Variable: When you call counter(), it creates a local variable var _counter = 0;. Notice the underscore _? In JavaScript, developers often use an underscore to signal "this variable should be private," even though it's just a regular variable.

    2. The Inner Functions: It creates two inner functions, add and retrieve. Because of closures, both of these inner functions have permanent access to the _counter variable.

    3. The Return Object: Instead of returning a single function (like in your find example), it returns an object containing those two functions: { add, retrieve }.

    4. The Result: When you do const c = counter();, c becomes that returned object. You can now use c.add(5) and c.retrieve().

Why do it this way? Because _counter is safely locked inside the closure! You cannot access it directly from the outside. If you try to run console.log(c._counter);, it will print undefined. The only way to change or view the number is by using the add and retrieve methods you explicitly provided. This prevents other parts of your code from accidentally breaking or overwriting your counter.      */




// Q6 : What is Module Pattern?
var Module = (function() {
    function privateMethod() {
        // do something
        console.log("private");
    }

    return {
        publicMethod: function() {
            // can call privateMethod();
            console.log("public");
        },
    };
})();

Module.publicMethod();
// Module.privateMethod(); // This will throw an error because privateMethod is not accessible outside the module.




// Q7 : Make this run only once
/* let view;
function likeTheVideo() {
    view = "Roadside Coder";
    console.log("Subscribe to", view);
}

likeTheVideo(); // Subscribe to Roadside Coder
likeTheVideo(); // Subscribe to Roadside Coder
likeTheVideo(); // Subscribe to Roadside Coder */

let view;

function likeTheVideo() {
    let called = 0;

    return function() {
        if(called > 0) {
            console.log("Already Subscribed to Roadside Coder");
        }
        else {
            view = "Roadside Coder";
            console.log("Subscribe to", view);
            called++;
        }
    };
}

let isSubscribed = likeTheVideo();
isSubscribed(); // Subscribe to Roadside Coder
isSubscribed(); // Already Subscribed to Roadside Coder
isSubscribed(); // Already Subscribed to Roadside Coder




// Q8 : Once Polyfill
