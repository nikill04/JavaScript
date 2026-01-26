// Part 2: Prototypes (The Blueprint System)
/* You asked if we only have Array.prototype. No, we have many!

Every "type" in JavaScript has a prototype (a blueprint) that gives it methods.
1. The Common Prototypes
"Array.prototype": Gives methods like .map(), .push(), .filter() to all arrays.
"String.prototype": Gives methods like .toUpperCase(), .trim() to all strings.
"Object.prototype": The "Mother" of all prototypes. Gives methods like .toString() or .hasOwnProperty().
"Function.prototype": Gives methods like .call(), .apply(), .bind() to all functions. */

/* 2. Visualizing the "Prototype Chain"
When you ask for a property or method on an item, JavaScript looks for it in a specific order. This is called the Prototype Chain.    */
// Scenario: Calling .toString() on an Array           
const myArr = [1, 2];
myArr.toString(); 

/* 1. Check myArr: Does the array variable itself have a method named toString? No.
2. Check Array.prototype: Does the Array blueprint have toString? Yes. (It uses this one).
3. (If it wasn't there) Check Object.prototype: Does the Object blueprint have it? Yes.                         */


/* 3. Custom Prototypes (Inheritance)
You can make your own prototypes to share methods between objects. This saves memory because you don't create a copy of the function for every single object.                  */
// Constructor Function
function Dog(name) {
  this.name = name;
}

// Adding a method to the Prototype (Shared by ALL Dogs)
Dog.prototype.bark = function() {
  console.log(this.name + " says Woof!");
};

const dog1 = new Dog("Buddy");
const dog2 = new Dog("Rex");

dog1.bark(); // Buddy says Woof!
dog2.bark(); // Rex says Woof!
// If we didn't use prototype, we would have to add a bark function inside every single Dog object, wasting memory.



/* Part 3: Polyfills (Filling the Holes)
A Polyfill is code that implements a feature on web browsers that do not support the feature. It "fills" the gap.

Scenario 1: The Browser is too old
Imagine you are using a browser from 2010 (like Internet Explorer 8). It does not know what .filter() is. If you run your code, it crashes.

The Solution: You write a Polyfill. You basically say: "Hey Browser, check if you have .filter. If you don't, I will teach you how to do it right now."

Scenario 2: Writing a Real Polyfill
Here is how you would write a polyfill for .includes(), assuming the browser doesn't have it   */
// Step 1: Check if it exists
if (!Array.prototype.includes) {
  // It's missing! Let's define it.
}

// Step 2: Define the logic
if (!Array.prototype.includes) {
  Array.prototype.includes = function(searchElement) {
    // 'this' refers to the array we are searching
    for (let i = 0; i < this.length; i++) {
      if (this[i] === searchElement) {
        return true; // Found it!
      }
    }
    return false; // scanned whole array, didn't find it
  };
}

// Step 3: Usage Now, even on an ancient computer, this code works:
const fruits2 = ["apple", "mango"];
console.log(fruits2.includes("apple")); // true (uses YOUR polyfill)