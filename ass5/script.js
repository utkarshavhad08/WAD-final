document.getElementById("regForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let user = {
        fname: document.getElementById("fname").value,
        lname: document.getElementById("lname").value,
        email: document.getElementById("email").value,
        mobile: document.getElementById("mobile").value
    };

    // Get existing data or create new array
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Push new user
    users.push(user);

    // Save back to localStorage
    localStorage.setItem("users", JSON.stringify(users));

    // AJAX POST (Dummy request)
    let xhr = new XMLHttpRequest();
    xhr.open("POST", "https://jsonplaceholder.typicode.com/posts", true);
    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4 && xhr.status === 201) {
            alert("Data sent successfully via AJAX!");
        }
    };

    xhr.send(JSON.stringify(user));

    document.getElementById("regForm").reset();
});