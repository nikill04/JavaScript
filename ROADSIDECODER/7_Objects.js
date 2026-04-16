// Objects in JavaScript

const property = "firstName";
const actualValue = "nikhil vasireddy";

const user = {
    name: "Roadside Coder",
    age: 24,
    "like this video": true,
    [property]: actualValue  // Computed property name. This will create a property with the name "firstName" and value "nikhil vasireddy" in the user object. i.e., when we want to use dynamic property names in an object, we can use computed property names by enclosing the expression in square brackets. The expression will be evaluated and the result will be used as the property name.
}

user.name = "Surya";
console.log(user.name) // Surya
console.log(user["name"]) // Surya
console.log(user["like this video"]) // true

console.log(user[property]) // nikhil vasireddy
console.log(user.firstName) // nikhil vasireddy
console.log(user["firstName"]) // nikhil vasireddy

delete user.age;
delete user["like this video"];
console.log(user.age) // undefined

for(key in user) {
    console.log(key, user[key]);
}




const func = (function (a) {
    delete a;
    // a is a local variable and delete operator only works on object properties i.e., only when we want to delete properties from an object. So, this will not affect "a" at all.
    return a;
})(5);

console.log(func); // 5




// Q1 : What's the Output?
const obj = {
    a: "one",
    b: "two",
    a: "three"
}

console.log(obj) // { a: 'three', b: 'two' } -> When we have duplicate keys in an object, the last key will overwrite the previous keys. So, in this case, the key "a" will have the value "three" and the key "b" will have the value "two".





// Q2 : Create a function multiplyByTwo(obj) that multiplies all numeric property values of nums by 2.
let nums = {
    a : 100, 
    b : 200,
    title : "My nums",
};
multiplyByTwo(nums);

function multiplyByTwo(obj) {
    for(key in obj) {
        if(typeof obj[key] === "number") {
            obj[key] *= 2;
        }
    }
}
console.log(nums); // { a: 200, b: 400, title: 'My nums' }





// Q3 : What's the output of the following code?
const a = {};
const b = {key : "b"};
const c = {key : "c"};

a[b] = 123;
a[c] = 456;

console.log(a[b]);  // 456
/* 
1. Object keys must be strings (or Symbols): In JavaScript, if you try to use an object as a key inside another object, JavaScript automatically converts that key object into a string.
    (In standard JavaScript objects, property keys can only be Strings or Symbols. If you provide any other data type (like a number, boolean, or another object), JavaScript will implicitly call the .toString() method on that value to convert it into a string before using it as a key.

    Key points:
        1. Strings: obj[1] becomes obj["1"].
        2. Objects: obj[{}] becomes obj["[object Object]"].)

2. String conversion: The default string representation of any plain JavaScript object is always "[object Object]".

3. The first assignment: When you write a[b] = 123, JavaScript converts the object b into a string. Under the hood, this becomes a["[object Object]"] = 123.

4. The overwrite: When you write a[c] = 456, JavaScript also converts the object c into a string. This becomes a["[object Object]"] = 456. Because the string key is identical, it overwrites the previous value of 123.

5. The result: When you call console.log(a[b]), JavaScript evaluates it as a["[object Object]"], which returns the most recently assigned value: 456.                     */





// Q4 : What's JSON.stringify and Json.parse?
const user2 = {
    name : "nikhil",
    age : 24
};

console.log(user2);

const strObj = JSON.stringify(user2); // JSON.stringify() is a method that converts a JavaScript object or value to a JSON string. 
console.log(strObj); // {"name":"nikhil","age":24}
console.log(JSON.parse(strObj)); // { name: 'nikhil', age: 24 }

// // One of the common usecases
// // 1. Storing data in localStorage: localStorage can only store strings, so we can use JSON.stringify() to convert an object into a string before storing it, and JSON.parse() to convert it back into an object when retrieving it.
// localStorage.setItem("test", user); // {test: "[object Object]"}
// localStorage.setItem("test2", JSON.stringify(user2)); // {test2: "{"name":"nikhil","age":24}"}
// console.log(localStorage.getItem("test")); // [object Object]
// console.log(localStorage.getItem("test2")); // {"name":"nikhil","age":24}
// console.log(JSON.parse(localStorage.getItem("test2"))); // { name: 'nikhil', age: 24 }





// Q5 : What's the Output?
console.log(..."Lydia"); // L, y, d, i, a





// Q6 : What's the output?
const user3 = { name : "Lydia", age : 21 };
const admin = { admin : true, ...user3 };

console.log(admin); // { admin: true, name: 'Lydia', age: 21 } -> The spread operator (...) is used to copy the properties of user3 into the admin object. So, the admin object will have all the properties of user3 along with the admin property set to true.





// Q7 : What's the Output?
const settings = {
    username : "surya",
    level : 19,
    health : 90
}

const data = JSON.stringify(settings, ["level", "health"]); // The second argument of JSON.stringify() is a replacer, which can be an array of strings that specifies which properties should be included in the resulting JSON string. In this case, only the "level" and "health" properties will be included in the JSON string.
console.log(data);
// Output: {"level":19,"health":90}





// Q8 : What's the Output?
const shape = {
    radius: 10,
    diameter() {
        return this.radius * 2;
    },
    perimeter: () => 2 * Math.PI * this.radius
};

console.log(shape.diameter()); // 20, Because when you call shape.diameter(), the this keyword refers to the shape object, so it correctly accesses shape.radius and returns 20.
console.log(shape.perimeter()); // NaN, Because when you call shape.perimeter(), the this keyword does not refer to the shape object, so it cannot access shape.radius. In an arrow function, the this keyword refers to the window object (or global object in Node.js), which does not have a radius property, so this.radius is undefined. Therefore, the expression 2 * Math.PI * this.radius evaluates to NaN (Not a Number).
// Keep an eye on whether the function is a regular function or an arrow function.





// Q9 : What is destructuring in objects?
let user4 = {
    name : "venkat",
    age: 21,
};

const { name } = user4; // Object destructuring allows us to extract properties from an object and assign them to variables with the same name. In this case, we are extracting the name property from the user4 object and assigning it to a variable called name.
console.log(name); // venkat


let user5 = {
    college : "IIT",
    city : "Delhi",
    fullName : {
        first : "Nikhil",
        last : "Vasireddy",
    }
}

const college = "SRM";
const { college : userCollege } = user5; // We can also assign the extracted property to a variable with a different name. In this case, we are extracting the college property from the user5 object and assigning it to a variable called userCollege.
console.log(userCollege); // IIT

const { fullName } = user5;
console.log(fullName); // { first: 'Nikhil', last: 'Vasireddy' }

const { fullName : {first} } = user5; // We can also destructure nested objects. In this case, we are extracting the first property from the fullName object which is a property of user5 and assigning it to a variable called first.
console.log(first); // Nikhil





// Q10 : Wht's the Output?
function getItems(fruitList, favoriteFruit, ...args) { // Rest parameter should always be the last parameter in the parameter list. But, that is not the case with the spread operator.
    return [...fruitList, ...args, favoriteFruit];
}

console.log(getItems(["banana", "apple"], "pear", "orange")); // ["banana", "apple", "orange", "pear"]





// Q11 : What's the Output?
let d = { greeting : "Hey!" };
let e;

e = d;
d.greeting = "Hello";
console.log(e.greeting); // Hello
// When we try to assign one object to another variable. we are not copying all of the properties of one object to the other variable. We just copy the reference of the object.





// Q12 : What's the Output?
console.log({ a: 1 } == { a: 1 });  // false
console.log({ a: 1 } === { a: 1 }); // false, because when we compare two objects using == or ===, we are comparing their references in memory, not their contents. Since these are two different objects in memory, they are not equal, even though they have the same properties and values.





// Q13 : What's the Output?
let person = { name: "Lydia" };
const members = [person];

person.name = "venky";
console.log(members); // [{ name: 'venky' }] -> When we push an object into an array, we are pushing the reference of that object into the array. So, when we change the property of that object, it will reflect in the array as well, because both the variable person and the first element of the members array are referencing the same object in memory. Therefore, when we change person.name to "venky", it also changes members[0].name to "venky". Hence, the output will be [{ name: 'venky' }].

person = null;
console.log(members); // [{ name: 'venky' }] -> When we set person to null, we are not deleting the object that person was referencing. We are just changing the reference of person to null. The original object that person was referencing still exists in memory and is still being referenced by members[0]. Therefore, when we log members, it will still show the original object with the name "venky". Hence, the output will be [{ name: 'venky' }].





// Q14 : What's the Output?
const value = { number: 10 };

const multiply = (x = { ...value }) => {
    console.log((x.number *= 2));
};

multiply()      // 20
multiply()      // 20
multiply(value) // 20
multiply(value) // 40

/* 
1. Default Parameters: x = ...
When you write (x = something), you are telling JavaScript: "If the person calling this function doesn't pass an argument (or passes undefined), use something instead."

Normal Scenario Example:
const greet = (name = "Guest") => {
    console.log("Hello, " + name);
};

greet("Alice"); // Prints: Hello, Alice
greet();        // Prints: Hello, Guest (Default value kicks in!)


2. The Spread Operator: { ...value }
The ... is called the Spread Operator. When you write { ...value }, you are telling JavaScript to open up the value object, take all of its properties, and drop them into a brand new object.

This is crucial: { ...value } creates a copy of the object. It does not point to the original object in memory. If you change the copy, the original stays safe.

Normal Scenario Example:
const user = { name: "Bob", age: 30 };
const copiedUser = { ...user }; // Creates a completely separate copy

copiedUser.age = 31; // We change the copy
console.log(user.age); // Prints 30. The original is untouched!


3. Step-by-Step Execution of Your Code

const value = { number: 10 };
You create an object in memory.

Call 1: multiply()
    -> You didn't pass an argument, so the default kicks in.
    -> JavaScript evaluates { ...value } and creates a brand new object: { number: 10 }.
    -> x is assigned to this new object.
    -> It multiplies 10 * 2.
    -> Logs 20. The original value object is completely untouched.

Call 2: multiply()
    -> You didn't pass an argument again.
    -> JavaScript creates another brand new object: { number: 10 }.
    -> It multiplies 10 * 2.
    -> Logs 20. The original value object is still untouched.

Call 3: multiply(value)
    -> This time, you did pass an argument: the original value object itself.
    -> Because you passed an argument, the default { ...value } is ignored.
    -> x now points directly to the original value object in memory.
    -> It multiplies the original object's number by 2 (10 * 2).
    -> Logs 20. BUT, because it mutated the original object, value is now { number: 20 }.

Call 4: multiply(value)
    -> You passed the original object again. The default is ignored.
    -> x points to the original value object, which is currently { number: 20 }.
    -> It multiplies it by 2 (20 * 2).
    -> Logs 40. The original value object is now { number: 40 }.      */





// Q15 : What's the Output?
function changeAgeAndReference(person) {
    person.age = 25;
    person = {
        name: "John",
        age: 50
    };

    return person;
}

const personObj1 = {
    name: "Alex",
    age: 30
};

const personObj2 = changeAgeAndReference(personObj1);

console.log(personObj1);  // -> ?
console.log(personObj2);  // -> ?

// Output1 : { name: 'Alex', age: 25 }
// Output2 : { name: 'John', age: 50 }





// Q16 : What's Shallow copy and Deep copy?
/* 
1. Shallow Copy: A shallow copy of an object is a new object that has the same top-level properties as the original object, but if any of those properties are themselves objects, they are not copied; instead, their references are copied. This means that changes to nested objects in the shallow copy will affect the original object. 

2. Deep Copy: A deep copy of an object is a new object that has the same properties and values as the original object, including all nested objects. Changes to the deep copy do not affect the original object.   */





// Q17 : How to deep copy / clone an object?
let user6 = {
    name : "Nikhil",
    age : 24,
};

const objClone1 = Object.assign({}, user6); // Object.assign() creates a shallow copy of the object. So, if there are nested objects, they will still be referenced in the new object.
objClone1.name = "Piyush";

const objClone2 = JSON.parse(JSON.stringify(user6)); // This is a common way to create a deep copy of an object. It converts the object to a JSON string and then parses it back to an object. However, this method has some limitations, such as it does not work with functions, undefined, or symbols, and it can also cause issues with circular references.
objClone2.name = "Surya";

const objClone3 = { ...user6 }; // The spread operator also creates a shallow copy of the object. So, if there are nested objects, they will still be referenced in the new object.
objClone3.name = "Venky";

console.log(user6, objClone1, objClone2, objClone3); // { name: 'Nikhil', age: 24 } { name: 'Piyush', age: 24 } { name: 'Surya', age: 24 } { name: 'Venky', age: 24 }