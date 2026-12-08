function updateClock() {

    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // Determine AM or PM
    const period = hours >= 12 ? "PM" : "AM";

    // Convert to 12-hour format
    hours = hours % 12 || 12;

    // Add leading zeros
    hours = String(hours).padStart(2, "0");

    minutes = String(minutes).padStart(2, "0");

    seconds = String(seconds).padStart(2, "0");

    // Display current time
    document.getElementById("time").textContent =
        `${hours}:${minutes}:${seconds}`;

    document.getElementById("period").textContent = period;

    // Display current date
    const options = {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    };

    document.getElementById("date").textContent =
        now.toLocaleDateString("en-IN", options);

}

// Display clock immediately
updateClock();

// Update clock every second
setInterval(updateClock, 1000);