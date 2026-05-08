function updateSliderValue() {
    const slider = document.getElementById("healthRating");
    const output = document.getElementById("sliderValue");
    if (slider && output) {
        output.textContent = slider.value;
    }
}

function validateFirstName() {
    const value = document.getElementById("firstName").value.trim();
    const error = document.getElementById("firstNameError");
    const pattern = /^[A-Za-z'-]{1,30}$/;

    if (!pattern.test(value)) {
        error.textContent = "First name must be 1-30 letters, apostrophes, or dashes.";
        return false;
    }
    error.textContent = "";
    return true;
}

function validateLastName() {
    const value = document.getElementById("lastName").value.trim();
    const error = document.getElementById("lastNameError");
    const pattern = /^[A-Za-z'2-5\-]{1,30}$/;

    if (!pattern.test(value)) {
        error.textContent = "Last name must be 1-30 valid characters.";
        return false;
    }
    error.textContent = "";
    return true;
}

function validateDOB() {
    const value = document.getElementById("dob").value;
    const error = document.getElementById("dobError");

    if (!value) {
        error.textContent = "Date of birth is required.";
        return false;
    }

    const dob = new Date(value);
    const today = new Date();
    const minDate = new Date();
    minDate.setFullYear(today.getFullYear() - 120);

    if (dob > today) {
        error.textContent = "Date of birth cannot be in the future.";
        return false;
    }

    if (dob < minDate) {
        error.textContent = "Date of birth cannot be more than 120 years ago.";
        return false;
    }

    error.textContent = "";
    return true;
}

function validateEmail() {
    const value = document.getElementById("email").value.trim().toLowerCase();
    const error = document.getElementById("emailError");
    const pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    document.getElementById("email").value = value;

    if (!pattern.test(value)) {
        error.textContent = "Enter a valid email address.";
        return false;
    }
    error.textContent = "";
    return true;
}

function validatePhone() {
    const value = document.getElementById("phone").value.trim();
    const error = document.getElementById("phoneError");
    const pattern = /^[0-9]{3}-[0-9]{3}-[0-9]{4}$/;

    if (!pattern.test(value)) {
        error.textContent = "Phone must be in the format 000-000-0000.";
        return false;
    }
    error.textContent = "";
    return true;
}

function validateUserId() {
    const input = document.getElementById("userid");
    const value = input.value.trim().toLowerCase();
    const error = document.getElementById("userIdError");
    const pattern = /^[A-Za-z][A-Za-z0-9_-]{4,29}$/;

    input.value = value;

    if (!pattern.test(value)) {
        error.textContent = "User ID must be 5-30 chars, start with a letter, and contain only letters, numbers, _ or -.";
        return false;
    }
    error.textContent = "";
    return true;
}

function validatePassword() {
    const password = document.getElementById("password").value;
    const userId = document.getElementById("userid").value.toLowerCase();
    const error = document.getElementById("passwordError");
    const pattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9])(?!.*['"]).{8,30}$/;

    if (!pattern.test(password)) {
        error.textContent = "Password must be 8-30 chars with upper, lower, number, special character, and no quotes.";
        return false;
    }

    if (password.toLowerCase().includes(userId) && userId.length > 0) {
        error.textContent = "Password cannot contain the User ID.";
        return false;
    }

    error.textContent = "";
    return true;
}

function validateRepassword() {
    const password = document.getElementById("password").value;
    const repassword = document.getElementById("repassword").value;
    const error = document.getElementById("repasswordError");

    if (password !== repassword) {
        error.textContent = "Passwords do not match.";
        return false;
    }

    error.textContent = "";
    return true;
}

function validateForm() {
    const valid =
        validateFirstName() &&
        validateLastName() &&
        validateDOB() &&
        validateEmail() &&
        validatePhone() &&
        validateUserId() &&
        validatePassword() &&
        validateRepassword();

    const submitBtn = document.getElementById("submitBtn");

    if (valid) {
        submitBtn.style.display = "inline-block";
    } else {
        submitBtn.style.display = "none";
    }
    let firstName = document.getElementById("firstName").value;
    setCookie("firstName", firstName, 48);
    return valid;
}

function finalSubmitCheck() {
    return validateForm();
}
// SAVE COOKIE
function setCookie(name, value, hours) {
    let date = new Date();
    date.setTime(date.getTime() + (hours * 60 * 60 * 1000));

    document.cookie =
        name + "=" + value +
        ";expires=" + date.toUTCString() +
        ";path=/";
}

// GET COOKIE
function getCookie(name) {
    let cookieName = name + "=";
    let decodedCookie = decodeURIComponent(document.cookie);
    let cookieArray = decodedCookie.split(';');

    for (let i = 0; i < cookieArray.length; i++) {
        let c = cookieArray[i];

        while (c.charAt(0) == ' ') {
            c = c.substring(1);
        }

        if (c.indexOf(cookieName) == 0) {
            return c.substring(cookieName.length, c.length);
        }
    }

    return "";
}

// CHECK COOKIE
function checkCookie() {
    let user = getCookie("firstName");

    if (user != "") {
        document.getElementById("welcomeMessage").innerHTML =
            "Welcome back, " + user;

        document.getElementById("firstName").value = user;
    }
}
// SAVE TO LOCAL STORAGE
document.getElementById("firstName").addEventListener("input", function() {
    localStorage.setItem("firstName", this.value);
});

document.getElementById("lastName").addEventListener("input", function() {
    localStorage.setItem("lastName", this.value);
});

document.getElementById("email").addEventListener("input", function() {
    localStorage.setItem("email", this.value);
});
// LOAD SAVED DATA
window.onload = function() {

    displayDate();
    checkCookie();

    if (localStorage.getItem("firstName")) {
        document.getElementById("firstName").value =
            localStorage.getItem("firstName");
    }

    if (localStorage.getItem("lastName")) {
        document.getElementById("lastName").value =
            localStorage.getItem("lastName");
    }

    if (localStorage.getItem("email")) {
        document.getElementById("email").value =
            localStorage.getItem("email");
    }
};