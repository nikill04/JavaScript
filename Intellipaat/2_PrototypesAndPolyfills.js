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
/* 
In JavaScript, functions are incredibly flexible. They aren't just blocks of code that run when you call them; functions are actually objects themselves, and they can be used as "blueprints" to build other objects.

Here is exactly what the new keyword is doing and how we use functions to create objects.

1. What does the new keyword do?
When you put new in front of a function call (like new Dog("Buddy")), it tells JavaScript to execute that function in a very specific, special way. Under the hood, JavaScript automatically does four things:

  1. Creates a brand-new, empty object: Think of it like a blank slate: {}.

  2. Links the prototype: It links this new empty object to the constructor function's prototype (Dog.prototype). This is the magic step that allows dog1 to access the .bark() method later on.

  3. Binds this to the new object: It points the this keyword inside the function to the brand-new object. So, when the code runs this.name = name;, it is adding a name property directly to that new blank object.

  4. Returns the new object: It automatically returns the newly created object from the function, which is why we can save it to the variable const dog1. (You don't even have to write return this; in the function).

2. How are we creating objects from functions?
In your code, Dog is what we call a Constructor Function.

Technically speaking, Dog is just a completely normal JavaScript function. You could call it without new (like Dog("Buddy")), but it wouldn't work the way you want it to, because this wouldn't point to a new object.

What makes it a "Constructor" is simply how we use it (by using new) and how we name it.

  -> The Capital Letter: By convention, JavaScript developers capitalize the first letter of a constructor function (Dog instead of dog). This is a visual warning to other developers that says, "Hey! This function is designed to build objects. You MUST use the new keyword when you call it."

Walking through your code step-by-step:
Here is exactly what happens when your code runs:
const dog1 = new Dog("Buddy");

  -> new creates {}.
  -> this points to {}.
  -> Dog("Buddy") runs, setting this.name = "Buddy". The object is now { name: "Buddy" }.
  -> The object is returned and stored in dog1.

dog1.bark(); // Buddy says Woof!

  -> JavaScript looks at the dog1 object: { name: "Buddy" }. It asks, "Does this object have a bark method directly on it?" * The answer is no.
  -> Because we used new, JavaScript knows to look at the prototype next. It checks Dog.prototype.
  -> It finds the bark function sitting there!
  -> It runs the function, dynamically using dog1's name ("Buddy"), resulting in "Buddy says Woof!".

By doing it this way, you can create 1,000 dogs using new Dog(), and they will all have their own unique names, but they will all share the exact same bark function in memory.                                   */



/* Part 3: Polyfills (Filling the Holes)
A Polyfill is code that implements a feature on web browsers that do not support the feature. It "fills" the gap.

Scenario 1: The Browser is too old
Imagine you are using a browser from 2010 (like Internet Explorer 8). It does not know what .filter() is. If you run your code, it crashes.

The Solution: You write a Polyfill. You basically say: "Hey Browser, check if you have .filter. If you don't, I will teach you how to do it right now."

Scenario 2: Writing a Real Polyfill
Here is how you would write a polyfill for .includes(), assuming the browser doesn't have it   */
// Step 1: Check if it exists
// if (!Array.prototype.includes) {
//   // It's missing! Let's define it.
// }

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