function validateLogin() {

    let valid = true;

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    // Username: uppercase + lowercase + number + special char + min 8
    let userPattern = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[@#$%^&*!]).{8,}$/;

    // Password: uppercase + special char + min 8
    let passPattern = /^(?=.*[A-Z])(?=.*[@#$%^&*!]).{8,}$/;

    // Username validation
    if (!userPattern.test(username)) {
        setError("userMsg", "✗ Invalid Username");
        valid = false;
    } else {
        setSuccess("userMsg", "✓ Correct");
    }

    // Password validation
    if (!passPattern.test(password)) {
        setError("passMsg", "✗ Invalid Password");
        valid = false;
    } else {
        setSuccess("passMsg", "✓ Correct");
    }

    return valid;
}

// Helper functions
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