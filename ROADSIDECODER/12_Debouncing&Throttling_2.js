const input = document.querySelector("input")
const defaultText = document.getElementById("default")
const debounceText = document.getElementById("debounce")
const throttleText = document.getElementById("throttle")

input.addEventListener("input", e => {
    defaultText.textContent = e.target.value;
    updateDebounceText(e.target.value);
    updateThrottleText(e.target.value);
})





const updateDebounceText = debounce(text => {
    debounceText.textContent = text;
}, 500);

function debounce(cb, delay = 1000) {
    let timeout;

    return (...args) => {
        if(timeout) clearTimeout(timeout);

        timeout = setTimeout(() => {
            cb(...args)
        }, delay);
    }
}

/* 
Step 1: Creating the function
When you write this:

const updateDebounceText = debounce(text => {
    debounceText.textContent = text;
}, 500);

You are calling the debounce function. The debounce function sets up the timeout variable, and then it returns this inner function:

(...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
        cb(...args)
    }, delay);
}

So, updateDebounceText is now equal to that returned inner function.

Infact you can even elaborate and say the updateDebounceText function has 

(...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
        // cb(...args) // Elaborate this one

        ((...args) => {
            debounceText.textContent = (...args);
        })()

    }, delay);
}
*/







// Throttling
/* 
How it Works
    -> Controlled Execution: When an event is triggered repeatedly, throttling ensures the function runs at a steady, consistent rate.
    -> Ignoring Extra Calls: Any calls made between the execution intervals are ignored.
    -> Leading/Trailing Edge: Typically, the function executes immediately on the first call (leading edge) and then enters a "cooldown" phase. 
*/

const updateThrottleText = throttle(text => {
    throttleText.textContent = text
}, 1000)

function throttle(cb, delay = 1000) {
    let shouldWait = false;
    let waitingArgs

    const timeoutFunc = () => {
        if(waitingArgs == null) {
            shouldWait = false;
        }
        else {
            cb(...waitingArgs);
            waitingArgs = null;
            setTimeout(timeoutFunc, delay)
        }

        // if(waitingArgs !== null) {
        //     cb(...waitingArgs);
        //     waitingArgs = null;
        // }
        // shouldWait = false;
    }

    return(...args) => {
        if(shouldWait) {
            waitingArgs = args;
            return;
        }

        cb(...args); // First immediately call the function, like right at the very start.
        // waitingArgs = null;
        
        // From now on check for 1sec(or if any other) delay
        shouldWait = true;

        setTimeout(timeoutFunc, delay);
    }
}


/* 
The Execution Timeline (300ms Delay)


1. The Leading Edge (Initial Execution)
Time: 0ms | User types: "J"
    Code Flow:
        -> Function receives args = ["J"].
        -> Checks if (shouldWait). It is false.
        -> Executes cb(["J"]) immediately. Screen updates to "J".
        -> Sets shouldWait = true.
        -> Calls setTimeout(timeoutFunc, 300).
    State at 0ms: shouldWait = true | waitingArgs = null | Timer 1 running (expires at 300ms).


2. The Cooldown Phase (Overwriting waitingArgs)
Time: 50ms | User types: "JA"
    Code Flow:
        -> Function receives args = ["JA"].
        -> Checks if (shouldWait). It is true.
        -> Executes waitingArgs = ["JA"].
        -> Hits return. Execution stops. Screen does not update.

Time: 150ms | User types: "JAV"
    Code Flow:
        -> Checks if (shouldWait). It is true.
        -> Executes waitingArgs = ["JAV"]. (This overwrites "JA").
        -> Hits return. Execution stops. Screen does not update.

Time: 250ms | User types: "JAVA"
    Code Flow:
        -> Checks if (shouldWait). It is true.
        -> Executes waitingArgs = ["JAVA"]. (This overwrites "JAV").
        -> Hits return. Execution stops. Screen does not update.
    State at 299ms: shouldWait = true | waitingArgs = ["JAVA"] | Timer 1 almost finished.


3. Timer Finishes (Trailing Edge Execution)
Time: 300ms | Timer 1 Expires
    Code Flow:
        -> Browser calls timeoutFunc().
        -> Checks if (waitingArgs == null). It evaluates to false because waitingArgs holds ["JAVA"].
        -> Moves to the else block.
        -> Executes cb(["JAVA"]). Screen updates to "JAVA".
        -> Sets waitingArgs = null.
        -> Calls setTimeout(timeoutFunc, 300). A new timer must start because we just executed the callback. We must enforce another 300ms of silence.
    State at 300ms: shouldWait = true | waitingArgs = null | Timer 2 running (expires at 600ms).


4. The Second Cooldown Phase
Time: 350ms | User types: "JAVAS"
    Code Flow:
        -> Checks if (shouldWait). It is true.
        -> Executes waitingArgs = ["JAVAS"].
        -> Hits return. Screen does not update.

Time: 450ms | User types: "JAVASC"
    Code Flow:
        -> Checks if (shouldWait). It is true.
        -> Executes waitingArgs = ["JAVASC"].
        -> Hits return. Screen does not update.
    State at 599ms: shouldWait = true | waitingArgs = ["JAVASC"] | Timer 2 almost finished.


5. Second Timer Finishes
Time: 600ms | Timer 2 Expires
    Code Flow:
        -> Browser calls timeoutFunc().
        -> Checks if (waitingArgs == null). It evaluates to false.
        -> Executes cb(["JAVASC"]). Screen updates to "JAVASC".
        -> Sets waitingArgs = null.
        -> Calls setTimeout(timeoutFunc, 300).
    State at 600ms: shouldWait = true | waitingArgs = null | Timer 3 running (expires at 900ms).


6. User Pauses Typing (System Reset)
The user stops typing entirely to read the screen.
Time: 900ms | Timer 3 Expires
    Code Flow:
        -> Browser calls timeoutFunc().
        -> Checks if (waitingArgs == null). Because the user stopped typing at 450ms, waitingArgs was never populated again. It evaluates to true.
        -> Executes shouldWait = false. The gate is now completely unlocked. No new timer is started.
    State at 900ms: shouldWait = false | waitingArgs = null | No active timers.


7. Post-Reset Execution (Identical to Step 1)
Time: 1400ms | User resumes typing: "JAVASCR"
    Code Flow:
        -> Function receives args = ["JAVASCR"].
        -> Checks if (shouldWait). It is false.
        -> Executes cb(["JAVASCR"]) immediately. Screen updates to "JAVASCR".
        -> Sets shouldWait = true.
        -> Calls setTimeout(timeoutFunc, 300).            */