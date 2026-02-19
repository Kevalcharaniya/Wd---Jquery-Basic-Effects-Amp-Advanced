// ===============================
// DIGITAL CLOCK MINI PROJECT
// ===============================

// Variable to store setInterval reference
let clockInterval = null;

// ----------------------------------
// Function: getCurrentTime()
// Business Logic:
// 1. Fetch current date & time
// 2. Extract hours, minutes, seconds
// 3. Format time properly
// 4. Display on screen
// 5. Show clean output on console
// ----------------------------------
function getCurrentTime() {

    // Step 1: Create Date object
    let now = new Date();

    // Step 2: Extract time values
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // Step 3: Add leading zero if needed
    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    // Step 4: Combine time
    let currentTime = `${hours}:${minutes}:${seconds}`;

    // Step 5: Display on UI
    document.getElementById("clock").innerText = currentTime;

    // Step 6: Clean console output
    console.clear();
    console.log("🕒 DIGITAL CLOCK RUNNING");
    console.log("-----------------------");
    console.log("Current Time :", currentTime);
}

// ----------------------------------
// Function: startClock()
// Business Logic:
// 1. Prevent multiple intervals
// 2. Start clock using setInterval
// ----------------------------------
function startClock() {

    if (clockInterval === null) {
        clockInterval = setInterval(getCurrentTime, 1000);
        console.log("✅ Clock Started");
    } else {
        console.log("⚠️ Clock already running");
    }
}

// ----------------------------------
// Function: stopClock()
// Business Logic:
// 1. Stop setInterval
// 2. Reset interval variable
// ----------------------------------
function stopClock() {

    clearInterval(clockInterval);
    clockInterval = null;

    console.clear();
    console.log("⏹️ Clock Stopped");
}
