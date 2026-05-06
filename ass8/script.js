function loadData() {

    // Create XMLHttpRequest object
    let xhr = new XMLHttpRequest();

    // Configure request
    xhr.open("GET", "http://localhost:3000/data", true);

    // When response is received
    xhr.onload = function () {

        if (xhr.status == 200) {

            // Display response
            document.getElementById("result").innerHTML = xhr.responseText;
        }
    };

    // Send request
    xhr.send();
}