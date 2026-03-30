const btn = document.getElementById("calculate");

btn.addEventListener("click", function () {

    // Inputs
    const dayInput = document.getElementById("day-input");
    const monthInput = document.getElementById("month-input");
    const yearInput = document.getElementById("year-input");

    const day = parseInt(dayInput.value);
    const month = parseInt(monthInput.value);
    const year = parseInt(yearInput.value);

    // Error elements
    const dayError = document.querySelector(".day-error");
    const monthError = document.querySelector(".month-error");
    const yearError = document.querySelector(".year-error");
    const dayTxt = document.querySelector(".day-txt");
    const monthTxt = document.querySelector(".month-txt");
    const yearTxt = document.querySelector(".year-txt");

    // Reset errors
    dayError.textContent = "";
    monthError.textContent = "";
    yearError.textContent = "";

    dayInput.style.borderColor = "";
    monthInput.style.borderColor = "";
    yearInput.style.borderColor = "";

    dayTxt.style.color = "rgb(99, 98, 98)";
    monthTxt.style.color =" rgb(99, 98, 98)";
    yearTxt.style.color = "rgb(99, 98, 98)";

    let isValid = true;

    // DAY validation
    if (!day) {
        dayError.textContent = "This field is required";
        dayInput.style.borderColor = "red";
        dayTxt.style.color = "red";
        isValid = false;
    } else if (day < 1 || day > 31) {
        dayError.textContent = "Must be a valid day";
        dayInput.style.borderColor = "red";
        dayTxt.style.color = "red";
        isValid = false;
    }

    // MONTH validation
    if (!month) {
        monthError.textContent = "This field is required";
        monthInput.style.borderColor = "red";
        monthTxt.style.color ="red";
        isValid = false;
    } else if (month < 1 || month > 12) {
        monthError.textContent = "Must be a valid month";
        monthInput.style.borderColor = "red";
        monthTxt.style.color ="red";
        isValid = false;
    }

    // YEAR validation
    const today = new Date();

    if (!year) {
        yearError.textContent = "This field is required";
        yearInput.style.borderColor = "red";
        yearTxt.style.color = "red";
        isValid = false;
    } else if (year > today.getFullYear()) {
        yearError.textContent = "Must be in the past";
        yearInput.style.borderColor = "red";
        yearTxt.style.color = "red";
        isValid = false;
    }

    // Stop if invalid
    if (!isValid) return;

    // -------------------------
    // AGE CALCULATION
    // -------------------------

    const birthDate = new Date(year, month - 1, day);

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;
        const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += prevMonth.getDate(); // correct days
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    // Output
    document.getElementById("year").textContent = years;
    document.getElementById("month").textContent = months;
    document.getElementById("days").textContent = days;
});