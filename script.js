
// Wait until the webpage is completely ready
$(document).ready(function () {

    // Display current date and time
    function updateDateTime() {
        let currentDate = new Date();

        $("#dateTime").text(
            "Current Date and Time: " +
            currentDate.toLocaleString()
        );
    }

    updateDateTime();

    // Welcome message
    console.log("Welcome to Impana D S Personal Website!");

    // Navigation hover effect
    $("nav a").hover(
        function () {
            $(this).css("color", "#f5c542");
        },
        function () {
            $(this).css("color", "white");
        }
    );

    // More About Me button
    $("#toggleButton").click(function () {
        $("#extraInfo").slideToggle(500);
    });

});

// JavaScript greeting function
function showGreeting() {

    let hour = new Date().getHours();
    let message;

    if (hour < 12) {
        message = "Good Morning!";
    }
    else if (hour < 17) {
        message = "Good Afternoon!";
    }
    else {
        message = "Good Evening!";
    }

    alert(message + " Welcome to Impana's Portfolio!");
}
