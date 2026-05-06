function validateLogin() {
    let valid = true;

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let userPattern = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[@#$%^&*!]).{8,}$/;
    let passPattern = /^(?=.*[A-Z])(?=.*[@#$%^&*!]).{8,}$/;

    // Username
    if (!userPattern.test(username)) {
        setError("userMsg", "Invalid format");
        valid = false;
    } else {
        setSuccess("userMsg", "✓ Correct");
    }

    // Password
    if (!passPattern.test(password)) {
        setError("passMsg", "Invalid format");
        valid = false;
    } else {
        setSuccess("passMsg", "✓ Correct");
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