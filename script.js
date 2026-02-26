const output = (html) => { document.getElementById("output").innerHTML = html; };
const input = () => { return document.getElementById("input").value; };
const clearInput = () => { document.getElementById("input").value = ""; };
const clearOutput = () => { document.getElementById("output").innerHTML = ""; };

// Ch 41 & 42: While and Do-While Loops
function whileLoopExample() {
    let i = 0;
    let text = "While Loop: ";
    // Condition is checked BEFORE the code runs
    while (i < 5) {
        text += i + " ";
        i++;
    }
    output(`<h1 style="color: green;">${text}</h1>`);
}

function doWhileLoopExample() {
    let i = 0;
    let text = "Do-While Loop: ";
    // Code runs at least ONCE before the condition is checked
    do {
        text += i + " ";
        i++;
    } while (i < 5);
    output(`<h1 style="color: green;">${text}</h1>`);
}

// Ch 39 & 40: Functions Passing Data Back (Return)
// This function calculates a square and RETURNS it
function calculateSquare(number) {
    return number * number;
}

function handleCalculate() {
    let val = input();
    if (!val) { alert("Please enter a number"); return; }
    
    // Calling function and catching the returned value
    let result = calculateSquare(Number(val));
    output(`The square of ${val} is <h1 style="color: green;">${result}</h1>`);
}

// Another return example: Checking even or odd
function isEven(number) {
    if (number % 2 === 0) {
        return true;
    } else {
        return false;
    }
}

function checkEvenOdd() {
    let val = input();
    if (!val) { alert("Enter a number"); return; }
    
    let result = isEven(Number(val));
    if (result) {
        output(`<h1 style="color: green;">${val} is Even</h1>`);
    } else {
        output(`<h1 style="color: red;">${val} is Odd</h1>`);
    }
}