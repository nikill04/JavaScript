// Explain 'this' keyword?
// What 'this' keyword will mean will depend on different contexts we are currently in.

this.a = 5; // 'this' here is a global context, so 'this.a' is equivalent to 'window.a' in a browser environment. So, we are assigning the value 5 to the property 'a' of the global object.
console.log(this.a); // 5
console.log(this) // In a browser environment, this will log the global object, which is 'window'. So, it will show all the properties and methods of the 'window' object, including 'a' which we just defined as 5.


this.b = 10;
function getParam() {
    console.log(this.b); // In a regular function, 'this' will refer to the parent object, which is the global object in this case. So, 'this.b' will refer to 'window.b', which is 10. 
    // If this function would have been in an object, then 'this' would have referred to that object instead of the global object.
}

getParam(); // 10

const getParam2 = () => {
    console.log(this.b); // In an arrow function, 'this' does not have its own context and it inherits 'this' from the parent scope or can be parent function. So, in this case, 'this' will refer to the global object as well, and 'this.b' will be 10.
}


let user = {
    name : "Piyush",
    age : 24,
    getDetails() {
        console.log(this.name)
    }
}
user.getDetails(); // In this case, 'this' will refer to the 'user' object, so 'this.name' will be "Piyush".

let user2 = {
    name : "John",
    age : 30,
    childObj : {
        newName : "Roadside Coder",
        getDetails() {
            console.log(this.newName, "and", this.name); 
        }
    }
}
user2.childObj.getDetails(); // In this case, 'this' will refer to the 'childObj' object, so 'this.newName' will be "Roadside Coder". However, 'this.name' will be undefined because 'name' is not a property of 'childObj'. 

let user3 = {
    name : "Alice",
    age : 28,
    getDetails: () => {
        console.log(this.name);
        console.log(this);
    }
}
user3.getDetails(); // In this case, 'this' will refer to the global object because it's an arrow function. So, 'this.name' will be undefined unless there is a 'name' property defined on the global object. The second console.log will show the global object itself.

let user4 = {
    name : "Bob",
    age : 35,
    getDetails() {
        const nestedArrow = () => console.log(this.name);
        nestedArrow(); // In this case, 'this' will refer to the 'user4' object because the arrow function inherits 'this' from its parent scope, which is the 'getDetails' method. So, 'this.name' will be "Bob".
    }
}
user4.getDetails(); // Bob





class user5 {
    constructor(n) {
        this.name = n; // In the constructor of a class, 'this' refers to the instance of the class that is being created. So, when we create a new instance of 'user5' and pass "Philip" as an argument, 'this.name' will be set to "Philip" for that instance.
    }

    getName() {
        console.log(this.name);
    }
}

const User = new user5("Philip");
console.log(User);
User.getName(); // Philip

/* 
In JavaScript, you don't have to declare properties before using them. When you write this.name = n inside a constructor, JavaScript checks if name exists on the instance. If it doesn't, it creates it on the fly and assigns the value.

Here is the breakdown of how this works:

1. Dynamic Property Creation
JavaScript objects are dynamic. You can add a property to an object at any time just by assigning a value to it.

    -> Inside the constructor, this represents the brand-new empty object {}.

    -> When the line this.name = n runs, it's literally saying: "Take this empty object and add a key called 'name' to it."

2. The "Formal" Way (Public Class Fields)
While your code is perfectly valid and very common, modern JavaScript (ES2022+) does allow you to declare variables at the top of the class if you prefer that style. It looks like this:
class user5 {
    name; // Explicit declaration (optional)

    constructor(n) {
        this.name = n;
    }
}
Even if you omit that top line, JavaScript does the exact same thing behind the scenes.

3. Comparison with Plain Objects
Think of it like a standard object. You don't have to "declare" age before you decide to add it to a user:
const person = {}; 
person.age = 25; // JavaScript just creates it now.

The class is simply a blueprint that automates this process every time you use new.                     */





// Q1 : What's the Output?
const user6 = {
    firstName : "Eve",
    getName() {
        const firstName = "Alex";
        return this.firstName;
    },
};

console.log(user6.getName())  // -> ?
/* Eve, because this in a regular function refers to the object that is calling the method, which is user6 in this case. */





// Q2 : What's the result of accessing its ref? Why?
function makeUser() {
    return {
        name : "John",
        ref: this,
    };
}

let user7 = makeUser();

console.log(user7.ref.name); // -> ?
/* O/P : undefined 
Because, in normal function, 'this' refers to the parent scope, which is the global object in this case. which has no 'name' property */

function makeUser2() {
    return {
        name : "John",
        ref() {
            return this;
        }
    }
}

const user8 = makeUser2();
console.log(user8)             // -> { name: 'John', ref: [Function: ref] }
console.log(user8.ref())       // -> { name: 'John', ref: [Function: ref] }
console.log(user8.ref)         // -> [Function: ref]
console.log(user8.ref().name); // -> John
/*
What is ref: [Function: ref]?
When you see [Function: ref] in your console, you are looking at a Data Type indicator.

    -> ref: This is the key (property name) inside your object.

    -> Function: This tells you the type of data stored at that key. Just as name: "John" tells you the type is a String, ref: [Function] tells you the type is a Function.

    -> : ref: This is the internal name of the function.

When you log user8.ref (without parentheses), you are asking JavaScript: "Show me the value stored in this variable." JavaScript shows you the function's definition rather than running it. It is a reference to a block of code sitting in memory.          */





// Q3 : What's the output?
const user9 = {
    name : "Charlie",
    logMessage() {
        console.log(this.name); 
    }
}
setTimeout(user9.logMessage, 1); // -> ?
/* O/P : undefined 
Because, here logMessage is passed as a callback to setTimeout rather than a method of user9. Here this complete logMessage is copied inside of setTimeout and is no longer have access to the user9 object. So, 'this' inside logMessage will refer to the global object, which does not have a 'name' property, resulting in undefined.          */

// If we want to fix this, we can avoid creating this as a callback and instead wrap it inside a function
setTimeout(function() {
    user9.logMessage();
}, 1); // Now logMessage is invoked as method of user9 object





// Q4 : What's the output?
const user10 = {
    name : "Peter",
    greet() {
        return `Hello, ${this.name}!`;
    },
    farewell: () => {
        return `Goodbye, ${this.name}!`;
    }   
}

console.log(user10.greet());    // -> ?
console.log(user10.farewell()); // -> ?
/* O/P :
Hello, Peter!
Goodbye, undefined! */





// Q5 : Create an object calculator
// let calculator = {
//     // ... your code ...
//     read() {
//         this.a = +prompt("a = ", 0);
//         this.b = +prompt("b = ", 0);
//     },

//     sum() {
//         return this.a + this.b;
//     },

//     mul() {
//         return this.a * this.b;
//     },
// };

// calculator.read();  // Reads two values from the user
// console.log(calculator.sum()); // Returns the sum of the two values
// console.log(calculator.mul()); // Returns the multiplication of the two values





// Q6 : What's the output?
var length = 4;

function callback() {
    console.log(this.length);
}

const object = {
    length : 5,
    method(fn) {
        fn();
    },
};

object.method(callback); // -> ?



var length2 = 4;

function callback2() {
    console.log(this.length);
}

const object2 = {
    length : 5,
    method() { // arguments = [callback, 2, 3]
        console.log(arguments);
        arguments[0]();
    }
}

object2.method(callback, 2, 3); // 3

/* 
O/P 1 : 4
O/P 2 : 3


2. The Rule of this: How a Function is Called
This is the most critical rule in JavaScript regarding this: The value of this is determined entirely by how a function is called, not where it was written.

There are two primary ways to call a function, and they change the value of this:

Scenario A: Calling a function with a dot (Object Method Invocation)
When there is an object to the left of a dot when the function is executed, this becomes that object.

const user = {
    name: "John",
    printName: function() {
        console.log(this.name);
    }
};

user.printName(); // There is an object left of the dot ('user').
// Therefore, 'this' = user. 
// Output: "John"


Scenario B: Calling a function without a dot (Plain Function Invocation)
When you execute a function simply by calling its name with parentheses—like fn() or myFunction()—there is no object to the left of a dot.

When this happens in non-strict mode, JavaScript defaults this to the Global Object. In a web browser, the Global Object is called window.

const myObj = {
    value: 10,
    run: function() {
        console.log(this);
    }
};

// Scenario A (Dot notation)
myObj.run(); // 'this' is myObj.

// Scenario B (No dot notation)
const detachedFunction = myObj.run; // We pass the function to a new variable
detachedFunction(); // We execute it without a dot. 'this' defaults to the window object!



The exact execution sequence:
    1. object.method(callback); executes. You pass the unexecuted callback function into method.
    2. Inside method, the variable fn now holds the callback function.
    3. The code executes fn();.
    4. Look closely at fn();. There is no object and no dot to the left of fn. It is a plain function invocation (Scenario B).
    5. Because there is no dot, JavaScript enforces the rule: this defaults to the Global Object (window).
    6. Inside the callback function, it evaluates console.log(this.length).
    7. Because this is window, it translates to console.log(window.length).
    8. Earlier, var length = 4; assigned window.length = 4.
    9. The console outputs 4.




Snippet 2: The Output is 3
What is happening:

    1. You call object2.method and pass three arguments: the callback function, the number 2, and the number 3.

    2. The arguments Object: Inside standard JavaScript functions, there is an automatic, array-like object called arguments that holds everything passed into the function. In this case, the arguments object looks like this behind the scenes:
    {
        0: callback,
        1: 2,
        2: 3,
        length: 3
    }   

    3. The Invocation: You execute the function using arguments[0]().

    4. The Rule: In JavaScript, arguments[0]() is technically a method call on the arguments object itself. It is identical in structure to calling obj.property(). Because it is called as a property of the arguments object, this gets bound to the arguments object.

    5. The Result: Inside the callback function, this.length is evaluating arguments.length. Because you passed exactly three arguments into method(), it logs 3.
*/





// Q7 : Implement calc

const calc = {
    total : 0,
    add(a) {
        this.total += a;
        return this; // Returning 'this' because, we need to return the calc object itself to allow chaining of methods.
    },
    subtract(a) {
        this.total -= a;
        return this; 
    },
    multiply(a) {
        this.total *= a;
        return this; 
    }, 
    divide(a) {
        this.total /= a;
        return this; 
    }
}

const result = calc.add(10).multiply(5).subtract(30).divide(5).add(50); // This calc can be an object or a function or anything else. And you can add n no. of functions in the chain. And at the end, you should be able to access the final result by calling result.total. Take initial value as 0.
console.log(result.total)