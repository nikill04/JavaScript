// Event Propagation in JS

// Q1 : What is Event Propagation?
/* 
Event Propagation (The Master Schedule)
Event Propagation is the browser's internal rulebook for deciding the exact sequence in which elements are notified about an event.

Since you clicked the button, the form, and the div simultaneously, the browser needs a schedule to determine whose JavaScript click listener gets to run first, second, and third. Event Propagation is the entire end-to-end process of calculating and executing that schedule across the nested elements.           */




// Keep this uncommented until Q6
const div = document.querySelector("div");
const form = document.querySelector("form");
const button = document.querySelector("button");


// // Q2 : What is Event Bubbling?
// /* 
// Event Bubbling (The Default Order)
// Event Bubbling is the specific sequence that the browser uses by default.

// It dictates an "inside-out" execution order. When the click happens, the browser triggers the click listener on the deepest, innermost element first. Then, it moves outward to the immediate parent, then to the grandparent.

//     Step 1: The <button> listener runs (innermost).
//     Step 2: The event bubbles up to the <form>. Its listener runs.
//     Step 3: The event bubbles up to the <div>. Its listener runs.    */

// div.addEventListener("click", function() {
//     alert("div");
// })

// button.addEventListener("click", function() {
//     alert("button");
// })

// form.addEventListener("click", function() {
//     alert("form");
// })





// // Q3 : event.target vs this.target vs event.currentTarget
// const div = document.querySelector("div");
// const form = document.querySelector("form");
// const button = document.querySelector("button");

// div.addEventListener("click", func);
// button.addEventListener("click", func);
// form.addEventListener("click", func);

// function func(event) {
//     alert("currenttarget = " + event.currentTarget.tagName + ", target = " + event.target.tagName + ", this = " + this.tagName);
// }
/* 
1. The "click" String and Event Types
"click" is a built-in event type recognized by the browser. The browser has a long list of standard events it watches for (e.g., "keydown", "scroll", "mouseenter").

What happens if you type something else, like "jump"?
You will not get an error. The browser will successfully attach the event listener and wait for a "jump" event to occur. However, because "jump" is not a standard browser interaction, a user clicking or typing will never trigger it. It will just sit there waiting forever (unless you write specific JavaScript to manually create and dispatch a custom event named "jump").


2. The func Without Parentheses and the event Parameter
This is one of the most critical concepts in JavaScript.

When you write: button2.addEventListener("click", func);

    -> Why no parentheses? If you wrote func(), you would be executing the function immediately the moment the script runs. By passing func without parentheses, you are passing a reference to the function. You are essentially giving the browser a set of instructions and saying, "Do not run this now. Keep it, and when a click happens, you execute it."

    -> Where does the event parameter come from? Because the browser is the one executing the function when the click happens, the browser automatically creates an Event Object behind the scenes. This object contains all the data about what just happened (mouse coordinates, what element was clicked, timestamp, etc.). The browser then automatically passes this Event Object as the first argument into your function. You named the parameter event, but you could name it e or clickData; it will still receive the same object from the browser.

    -> 1. The Meaning of Parentheses ()
        -> In JavaScript, parentheses attached to a function name (()) are an active command. They are the Execution Operator.
        -> When the JavaScript engine sees (), it interprets it as a strict, immediate instruction: "Stop whatever else you are doing and execute the code inside this function exactly right now."
    -> 2. How JavaScript Reads addEventListener
        -> addEventListener is itself a function. In JavaScript, there is a strict rule for executing any function: All arguments inside a function's parentheses must be fully evaluated before the outer function can run.
        -> Here is the exact, step-by-step chronological order of what the JavaScript engine does when it reads your file on page load:
    
    -> Scenario A: Writing func() (With Parentheses)
        Code: button.addEventListener("click", func());
            -> The JavaScript engine reads the line of code.
            -> It sees you want to run addEventListener, but before it can do that, it must evaluate the two arguments you provided: "click" and func().
            -> It evaluates Argument 1 ("click"). It recognizes it as a string of text.
            -> It evaluates Argument 2 (func()).
            -> It sees the Execution Operator (). Following its strict rules, the engine stops evaluating addEventListener and executes the code inside func immediately. This is why the alert pops up on page load.
            -> Once the alert is dismissed, func finishes. Because func does not have a return statement, it evaluates to undefined.
            -> The engine substitutes undefined into the second argument.
            -> Finally, the engine executes addEventListener using the evaluated arguments: button.addEventListener("click", undefined);
            -> When you actually click the button later, nothing happens, because the listener was given undefined instead of code.


3. event.target vs event.currentTarget vs this

    Property: event.target
    Definition: The element that originated the event. The deepest element physically clicked.
    In your HTML (If you click the BUTTON): It is always the <button>. Even when the event bubbles up to the form or div, event.target remains the button. 

    Property: event.currentTarget
    Definition: The element that the current event listener is attached to.
    In your HTML (If you click the BUTTON): It changes as it bubbles. When the button's listener runs, it is <button>. When the form's listener runs, it is <form>. When the div's listener runs, it is <div>. 

    Property: this
    Definition: Inside a standard function() {} event listener, this is automatically set to be identical to event.currentTarget.
In your HTML (If you click the BUTTON): Same as above. It changes based on which listener is currently running (<button>, then <form>, then <div>). 


4. What is .tagName?
The event.target and event.currentTarget properties point to actual HTML elements (DOM nodes).

Every HTML element in the DOM has built-in properties you can access. .tagName is simply one of those properties. When you ask an element for its .tagName, it returns a string of the HTML tag name, strictly in uppercase letters.

So, when the browser evaluates event.target.tagName, it is looking at the button element object and extracting the string "BUTTON".


If you write console.log(event.target) or console.log(event.currentTarget), it will not print the simple text string "BUTTON" or "FORM".
Instead, it will print the actual, raw HTML element to your console. It will look exactly like it does in your HTML file: <button>BUTTON</button>.

Why does this happen?
    -> HTML Elements are Objects: When the browser loads your HTML page, it converts every single tag into a massive JavaScript Object (specifically, a DOM Element Object).
    -> The Object Holds Everything: event.target points to that entire object. That object contains hundreds of pieces of data about the button: its width, its height, its color, its text content, whether it is disabled, and much more.
    -> tagName is Just One Property: Because event.target is a giant container of information, logging it prints the whole container. When you add .tagName, you are reaching inside that container and saying, "I do not care about the width, height, or color. Just pull out the specific string of text that represents the tag name."

Code                       What it represents                                               What it prints in the console
event.target               The entire DOM Element Object.                                   <button>BUTTON</button>
event.target.tagName       A specific string property extracted from the object.            "BUTTON"""
event.target.innerHTML     Another specific string property extracted from the object.      "BUTTON"" (The text inside the tag)"
*/





// What is Event Capturing / Trickling(From Top to Bottom(Reverse of Bubbling))?

// div.addEventListener("click", function() {
//     alert("div")
// }, {
//     capture : true,
// })

// button.addEventListener("click", function() {
//     alert("button");
// })

// form.addEventListener("click", function() {
//     alert("form");
// })
/* 
The Alert Sequence:
    First alert: "div"
    Second alert: "button"
    Third alert: "form"

Why this happens (Step-by-Step)
By adding { capture: true } to the div3 listener, you have changed its behavior. Instead of waiting for the event to bubble up from the bottom, it now intercepts the event on its way down from the top.

Here is the exact timeline of the click event traveling through the DOM:

1. The Capturing Phase (Top-Down)
    -> The click event starts at the Window and moves downward to find the target.
    -> The event hits div3.
    -> Because div3 has { capture: true }, its listener is triggered immediately during this downward phase.
    -> Result: Alerts "div"
    -> The event continues downward to form3. form3 does not have a capturing listener, so nothing happens yet.

2. The Target Phase
    -> The event reaches the actual element you clicked: button3.
    -> button3 has a standard event listener.
    -> Result: Alerts "button"

3. The Bubbling Phase (Bottom-Up)
    -> The event reverses direction and starts bubbling back up.
    -> It hits form3. form3 has a standard (bubbling) listener.
    -> Result: Alerts "form"
    -> The event hits div3 again on the way up. However, div3's listener was set strictly to the capturing phase. It ignores the event during the bubbling phase.
*/
// div.addEventListener("click", function() {
//     alert("div")
// }, {
//     capture : true,
// })

// button.addEventListener(
//     "click", 
//     function() {
//         alert("button");
//     }, 
//     {
//         capture : true,
//     } 

//     // Even if you comment out the capture here, you will achieve the perfect trickling as this is the last element(bottom element)
// );

// form.addEventListener(
//     "click", 
//     function() {
//         alert("form");
//     }, 
//     {
//         capture : true,
//     }
// );





// How do you stop bubbling or capturing?
// div.addEventListener("click", function(e) {
//     // e.stopPropagation();
//     alert("div");
// });

// button.addEventListener("click", function(e) {
//     e.stopPropagation(); 
//     alert("button");
// });

// form.addEventListener("click", function(e) {
//     // e.stopPropagation();
//     alert("form");
// })
/* Here, we kept .stopPropagation() in button, so When we click button, only button event is triggered, it won't propagate further. But now if you click form, you still get form and div alerts as you didn't stop the propagation of events from form by keeping .stopPropagation() at form. */

// When you button and form alerts but not div alert, you don't want event propagation until div element.
// div.addEventListener("click", function(e) {
//     alert("div");
// })

// button.addEventListener("click", function(e) {
//     alert("button");
// })

// form.addEventListener("click", function(e) {
//     e.stopPropagation();
//     alert("form");
// })

// Then above same can be done in trickling process as well.

// If when we click the button, if we want form event, button event then the div event to be executed respectively.
// button.addEventListener("click", function(e) {
//     alert("button");
// })

// div.addEventListener("click", function(e) {
//     alert("div");
// })

// form.addEventListener(
//     "click",
//     function(e) {
//         alert("form");
//     }, 
//     {
//         capture : true
//     }
// )





// Q6 : What is Event Delegation?
/* 
Event Delegation is a JavaScript programming pattern where you attach a single event listener to a parent element instead of attaching multiple listeners to every single child element.

It relies entirely on the concept of Event Bubbling and the event.target property that we discussed earlier.

How It Works
Because events naturally bubble up the DOM tree, a click on any nested child element will eventually pass through its parent.

    1. You put one listener on the parent container (e.g., a <ul> or a <div>).

    2. A user clicks a specific child element (e.g., a <button> inside that div).

    3. The event bubbles up to the parent.

    4. The parent's listener catches the event.

    5. The parent uses event.target to check exactly which child triggered the event and executes the appropriate code.

Why Use It? (The Benefits)
    Better Performance: Having 1 listener on a parent uses significantly less memory than having 1,000 separate listeners on 1,000 individual buttons.

    Handles Dynamic Elements: If you use JavaScript to add a brand new button to the DOM after the page has already loaded, you do not need to attach a new listener to it. The parent element is already listening and will automatically catch bubbles from the newly created child.

    Cleaner Code: It requires writing less repetitive JavaScript setup code.

Ex: Like imagine a e-commerce website like amazon, there would be 100s to 100's of thousands of products on a single page, it would be so worst to keep that 100's of thousands of eventListeners i.e., for every product.          */
// document.querySelector(".products").addEventListener("click", (event) => {
//     console.log(event.target);
//     console.log(event);
// })

// This below one is just for example.
// document.querySelector(".products").addEventListener("click", (event) => {   
//     console.log(event.target.closest("div"))
//     console.log(event.target.closest("span"));
//     console.log(event);

//     if(event.target.tagName === "SPAN") {
//         window.location.href += "/" + event.target.className; // i.e., when we click on span element in th prodcuts class element, then our page will be routed to that span class element
//     }
// })





// Q7 : Create a Modal which closes only by clicking on the negative space(space outside of the Modal)?
// const container = document.querySelector(".modalContainer")
// const button = document.querySelector(".modalButton")

// button.addEventListener("click", () => {
//     toggleModal(true);
// });

// function toggleModal(toggle) {
//     container.style.display = toggle ? "flex" : "none";
// }

// container.addEventListener("click", (event) => {
//     if(event.target.className === "modalContainer") toggleModal(false);
// })