// Function to display current time
function showTime() {

    // Get current date and time
    let date = new Date();

    // Extract hours, minutes, seconds
    let hours = date.getHours();
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();

    // Add leading zero if value < 10
    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    // Display time in HH:MM:SS format
    document.getElementById("clock").innerText =
        hours + ":" + minutes + ":" + seconds;
}

// Call function every 1 second
setInterval(showTime, 1000);

// Initial call so clock shows immediately
showTime();
