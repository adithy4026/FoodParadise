// Food Paradise - JavaScript file

// Part 1: our first message
console.log("Welcome to Food Paradise!");

// Part 2: a variable stores information
const restaurantName = "Food Paradise";
console.log("Restaurant name: " + restaurantName);

// Part 3: show the current year in the footer
const currentYear = new Date().getFullYear();
document.getElementById("year").textContent = currentYear;

// Part 4: open and close the menu on phones
const menuButton = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

menuButton.addEventListener("click", function () {
    mainNav.classList.toggle("open");
});

// Part 5: close the menu when a link is clicked
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        mainNav.classList.remove("open");
    });
});

// Part 6: "back to top" button
const topButton = document.getElementById("top-button");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        topButton.classList.add("show");
    } else {
        topButton.classList.remove("show");
    }
});

topButton.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// Part 7: table booking form validation and confirmation

// A function that shows (or clears) an error message
function showError(errorId, message) {
    document.getElementById(errorId).textContent = message;
}

const bookingForm = document.getElementById("booking-form");
const confirmationBox = document.getElementById("booking-confirmation");

bookingForm.addEventListener("submit", function (event) {
    // Stop the page from reloading
    event.preventDefault();

    // Hide any old confirmation message
    confirmationBox.hidden = true;

    // We assume the form is valid until we find a mistake
    let isValid = true;

    // Check 1: name (at least 3 characters)
    const nameValue = document.getElementById("customer-name").value.trim();
    if (nameValue.length < 3) {
        showError("name-error", "Please enter your full name (at least 3 letters).");
        isValid = false;
    } else {
        showError("name-error", "");
    }

    // Check 2: phone (10 digits, starting with 6, 7, 8 or 9)
    const phoneValue = document.getElementById("phone").value.trim();
    const phonePattern = /^[6-9][0-9]{9}$/;
    if (!phonePattern.test(phoneValue)) {
        showError("phone-error", "Enter a 10-digit mobile number starting with 6, 7, 8 or 9.");
        isValid = false;
    } else {
        showError("phone-error", "");
    }

    // Check 3: date (not empty, not in the past, not a Sunday)
    const dateValue = document.getElementById("booking-date").value;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const selectedDate = new Date(dateValue + "T00:00:00");

    if (dateValue === "") {
        showError("date-error", "Please choose a booking date.");
        isValid = false;
    } else if (selectedDate < today) {
        showError("date-error", "Please choose today or a future date.");
        isValid = false;
    } else if (selectedDate.getDay() === 0) {
        showError("date-error", "We are closed on Sunday. Please choose another day.");
        isValid = false;
    } else {
        showError("date-error", "");
    }

    // Check 4: time (between 7:00 AM and 8:00 PM)
    const timeValue = document.getElementById("booking-time").value;
    if (timeValue === "") {
        showError("time-error", "Please choose a booking time.");
        isValid = false;
    } else if (timeValue < "07:00" || timeValue > "20:00") {
        showError("time-error", "We are open from 7:00 AM to 8:00 PM.");
        isValid = false;
    } else {
        showError("time-error", "");
    }

    // Check 5: number of guests (a whole number from 1 to 20)
    const guestsValue = Number(document.getElementById("guests").value);
    if (!Number.isInteger(guestsValue) || guestsValue < 1 || guestsValue > 20) {
        showError("guests-error", "Please enter a number of guests from 1 to 20.");
        isValid = false;
    } else {
        showError("guests-error", "");
    }

    // If every check passed
    if (isValid) {
        console.log("Booking form is valid.");

        // Turn the date and time into readable text
        const dateText = selectedDate.toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });
        const timeText = new Date("2000-01-01T" + timeValue).toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit"
        });

        // Build the confirmation message
        const requestsValue = document.getElementById("requests").value.trim();

        let message = nameValue + ", we have your booking request for " +
            guestsValue + " guest(s) on " + dateText + " at " + timeText + ".";

        if (requestsValue !== "") {
            message = message + " Special request: " + requestsValue + ".";
        }

        message = message + " Please call 9886047923 to confirm your table.";

        // Show the message and clear the form
        document.getElementById("confirmation-text").textContent = message;
        confirmationBox.hidden = false;
        bookingForm.reset();
        confirmationBox.scrollIntoView({ behavior: "smooth", block: "center" });
    }
});