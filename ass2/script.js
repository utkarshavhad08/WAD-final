function validateForm() {
    let valid = true;

    let fname = document.getElementById("fname").value;
    let lname = document.getElementById("lname").value;
    let password = document.getElementById("password").value;
    let email = document.getElementById("email").value;
    let mobile = document.getElementById("mobile").value;
    let address = document.getElementById("address").value;

    let namePattern = /^[A-Za-z]+$/;
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    let mobilePattern = /^[0-9]{10}$/;

    // First Name
    if (!namePattern.test(fname) || fname.length < 6) {
        setError("fnameMsg", "Invalid First Name");
        valid = false;
    } else {
        setSuccess("fnameMsg", "✓");
    }

    // Last Name
    if (lname.trim() === "") {
        setError("lnameMsg", "Required");
        valid = false;
    } else {
        setSuccess("lnameMsg", "✓");
    }

    // Password
    if (password.length < 6) {
        setError("passMsg", "Min 6 characters");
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

    // Address
    if (address.trim() === "") {
        setError("addrMsg", "Required");
        valid = false;
    } else {
        setSuccess("addrMsg", "✓");
    }

    return valid;
}

// Helper functions
function setError(id, message) {
    let element = document.getElementById(id);
    element.innerHTML = message;
    element.className = "error";
}

function setSuccess(id, message) {
    let element = document.getElementById(id);
    element.innerHTML = message;
    element.className = "success";
}