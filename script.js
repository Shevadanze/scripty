// Variables
let greetingMessage = "Welcome to the JS Learning Demo!";
console.log(greetingMessage);

// Function to process user input
function processInput() {
    // Capture user input
    let name = document.getElementById("nameInput").value;
    let age = parseInt(document.getElementById("ageInput").value);

    // Decision using if/else
    let message;
    if (age >= 18) {
        message = "Hello " + name + "! You are an adult.";
    } else if (age > 0) {
        message = "Hello " + name + "! You are still a minor.";
    } else {
        message = "Please enter a valid age.";
    }

    // Output results
    console.log(message);

    // Update DOM dynamically
    document.getElementById("output").textContent = message;
}

// Event listener: respond to user action
document.getElementById("submitBtn").addEventListener("click", processInput);

// Demonstrate a loop
function countDown(n) {
    console.log("Countdown from " + n + ":");
    for (let i = n; i >= 0; i--) {
        console.log(i);
    }
}

// Call loop function
countDown(5);
