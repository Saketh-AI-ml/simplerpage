// ======================================
// 1. WELCOME MESSAGE
// ======================================

window.addEventListener("load", function () {
    console.log("🚀 Website loaded successfully!");
});


// ======================================
// 2. FORM SUBMISSION
// ======================================

const form = document.querySelector("form");

form.addEventListener("submit", function (event) {

    // Prevent page refresh
    event.preventDefault();

    const name = document.querySelector(
        'input[type="text"]'
    ).value;

    const email = document.querySelector(
        'input[type="email"]'
    ).value;

    const message = document.querySelector(
        "textarea"
    ).value;


    // Check whether fields are empty
    if (name === "" || email === "" || message === "") {

        alert("⚠️ Please fill in all the fields!");

        return;
    }


    // Success message
    alert(
        "🎉 Thank you, " +
        name +
        "!\n\nYour message has been submitted successfully."
    );


    // Clear form
    form.reset();
});


// ======================================
// 3. DYNAMIC GREETING
// ======================================

const header = document.querySelector("header");

const greeting = document.createElement("p");

const hour = new Date().getHours();

let greetingText;

if (hour < 12) {
    greetingText = "🌅 Good Morning!";
}
else if (hour < 18) {
    greetingText = "☀️ Good Afternoon!";
}
else {
    greetingText = "🌙 Good Evening!";
}

greeting.textContent = greetingText;

header.appendChild(greeting);


// ======================================
// 4. CLICK EFFECT FOR DETAILS
// ======================================

const detailsElements = document.querySelectorAll("details");

detailsElements.forEach(function (detail) {

    detail.addEventListener("toggle", function () {

        if (detail.open) {
            console.log("📖 Details opened");
        }
        else {
            console.log("📕 Details closed");
        }

    });

});


// ======================================
// 5. CURRENT YEAR
// ======================================

const footer = document.querySelector("footer");

const year = new Date().getFullYear();

const yearText = footer.querySelector("p:last-child");

yearText.textContent = "© " + year + " My Amazing Website";


// ======================================
// 6. SKILL PROGRESS ANIMATION
// ======================================

const progressBars = document.querySelectorAll("progress");

progressBars.forEach(function (progress) {

    const target = progress.value;

    progress.value = 0;

    let current = 0;

    const animation = setInterval(function () {

        current++;

        progress.value = current;

        if (current >= target) {
            clearInterval(animation);
        }

    }, 15);

});


// ======================================
// 7. BUTTON CLICK EFFECT
// ======================================

const button = document.querySelector("button");

button.addEventListener("click", function () {

    console.log("🚀 Submit button clicked!");

});


// ======================================
// 8. CONSOLE MESSAGE
// ======================================

console.log(
    "🔥 Welcome to My Amazing Website!"
);

console.log(
    "HTML + CSS + JavaScript = 🚀"
);