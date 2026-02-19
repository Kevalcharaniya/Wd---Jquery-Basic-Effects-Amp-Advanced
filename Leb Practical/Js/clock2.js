/*************************************************
 * Digital Clock Mini Project
 * Concepts Used:
 * 1. setInterval()
 * 2. Date()
 * 3. Arrays
 * 4. innerHTML
 *************************************************/

// Arrays to store day and month names
const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const months = ["January", "February", "March", "April", "May", "June",
                "July", "August", "September", "October", "November", "December"];

// Function to display time and date
function showClock() {

    // Create Date object
    const now = new Date();

    // Fetch hours, minutes and seconds
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // Convert 24-hour format to 12-hour format
    let session = "AM";
    if (hours >= 12) {
        session = "PM";
    }
    if (hours > 12) {
        hours = hours - 12;
    }
    if (hours === 0) {
        hours = 12;
    }

    // Add leading zero if needed
    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    // Display time using innerHTML
    document.getElementById("clock").innerHTML =
        hours + ":" + minutes + ":" + seconds + " " + session;

    // Get day, date, month and year
    const dayName = days[now.getDay()];
    const monthName = months[now.getMonth()];
    const date = now.getDate();
    const year = now.getFullYear();

    // Display date using innerHTML
    document.getElementById("date").innerHTML =
        dayName + ", " + date + " " + monthName + " " + year;
}

// Call function every 1 second using setInterval
setInterval(showClock, 1000);

// Initial call to avoid delay
showClock();
