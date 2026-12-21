

// Function to create the December calendar

function createCalendar() {

    var calendarHTML = "";

    calendarHTML += "<div class='weekday'>Sun</div>";
    calendarHTML += "<div class='weekday'>Mon</div>";
    calendarHTML += "<div class='weekday'>Tue</div>";
    calendarHTML += "<div class='weekday'>Wed</div>";
    calendarHTML += "<div class='weekday'>Thu</div>";
    calendarHTML += "<div class='weekday'>Fri</div>";
    calendarHTML += "<div class='weekday'>Sat</div>";

    var today = new Date();
    var currentDay = today.getDate();
    var currentMonth = today.getMonth();
    var currentYear = today.getFullYear();
    var firstDay = new Date(2026, 11, 1).getDay();

    for (var space = 0; space < firstDay; space++) {
        calendarHTML += "<div class='date'></div>";
    }

    for (var day = 1; day <= 31; day++) {

        var event = "";

        if (day === 21) {
            event = "Morning Reformer";
        } else if (day === 22) {
            event = "Full Body Flow";
        } else if (day === 23) {
            event = "Infrared Therapy";
        } else if (day === 24) {
            event = "Holiday Pilates";
        } else if (day === 25) {
            event = "Studio Closed";
        } else if (day === 26) {
            event = "Sauna Session";
        } else if (day === 28) {
            event = "Private Reformer Classes";
        } else if (day === 30) {
            event = "Wellness Reset";
        }

        if (currentYear > 2026 || (currentYear === 2026 && currentMonth > 11) || (currentYear === 2026 && currentMonth === 11 && day < currentDay)) {

            calendarHTML += "<div class='date passed'>" + day + " X</div>";

        } else {

            calendarHTML += "<div class='date'>" + day;

            if (event !== "") {
                calendarHTML += "<span class='event'>" + event + "</span>";
            }

            calendarHTML += "</div>";
        }
    }

    var calendar = document.getElementById("calendar");

    if (calendar) {
        calendar.innerHTML = calendarHTML;
    }

}

// Display the calendar only on the Creativity page

if (document.getElementById("calendar")) {
    createCalendar();
}

// Membership Form Submission

var membershipForm = document.getElementById("membership-form");

if (membershipForm) {
    membershipForm.addEventListener("submit", function(event) {

        event.preventDefault();

        alert("Your Piladies membership form has been completed successfully! Thank you for choosing us. Please check your email for further details.");

        membershipForm.reset();

    });
}
