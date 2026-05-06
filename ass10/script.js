function validateForm() {

    let valid = true;

    let name = document.getElementById("name").value;
    let password = document.getElementById("password").value;
    let email = document.getElementById("email").value;
    let mobile = document.getElementById("mobile").value;
    let address = document.getElementById("address").value;

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    let mobilePattern = /^[0-9]{10}$/;

    // Name
    if (name.trim() === "") {
        setError("nameMsg", "Required");
        valid = false;
    } else {
        setSuccess("nameMsg", "✓");
    }

    // Password
    if (password.length < 6) {
        setError("passMsg", "Min 6 chars");
        valid = false;
    } else {
        setSuccess("passMsg", "✓");
    }

    // Email
    if (!emailPattern.test(email)) {
        setError("emailMsg", "Invalid Email");
        valid = false;
    } else {
        setSuccess("emailMsg", "✓");
    }

    // Mobile
    if (!mobilePattern.test(mobile)) {
        setError("mobileMsg", "10 digits only");
        valid = false;
    } else {
        setSuccess("mobileMsg", "✓");
    }

    // Sex
    let sex = document.getElementsByName("sex");
    let selected = false;
    for (let i = 0; i < sex.length; i++) {
        if (sex[i].checked) selected = true;
    }

    if (!selected) {
        setError("sexMsg", "Select gender");
        valid = false;
    } else {
        setSuccess("sexMsg", "✓");
    }

    // DOB
    let day = document.getElementById("day").value;
    let month = document.getElementById("month").value;
    let year = document.getElementById("year").value;

    if (day === "Day" || month === "Month" || year === "Year") {
        setError("dobMsg", "Select DOB");
        valid = false;
    } else {
        setSuccess("dobMsg", "✓");
    }

    // Language
    let langs = document.getElementsByName("lang");
    let langSelected = false;

    for (let i = 0; i < langs.length; i++) {
        if (langs[i].checked) langSelected = true;
    }

    if (!langSelected) {
        setError("langMsg", "Select at least one");
        valid = false;
    } else {
        setSuccess("langMsg", "✓");
    }

    // Address
    if (address.trim() === "") {
        setError("addrMsg", "Required");
        valid = false;
    } else {
        setSuccess("addrMsg", "✓");
    }

    return valid;
}

function setError(id, msg) {
    let el = document.getElementById(id);
    el.innerHTML = msg;
    el.className = "error";
}

function setSuccess(id, msg) {
    let el = document.getElementById(id);
    el.innerHTML = msg;
    el.className = "success";
}

// Populate DOB dropdowns
window.onload = function () {

    let day = document.getElementById("day");
    let month = document.getElementById("month");
    let year = document.getElementById("year");

    for (let i = 1; i <= 31; i++) {
        day.innerHTML += `<option>${i}</option>`;
    }

    for (let i = 1; i <= 12; i++) {
        month.innerHTML += `<option>${i}</option>`;
    }

    for (let i = 1980; i <= 2025; i++) {
        year.innerHTML += `<option>${i}</option>`;
    }
};