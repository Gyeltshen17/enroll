function signUp() {
    var password = document.getElementById("pw").value;
    var confirmPassword = document.getElementById("confirm-pw").value;
    
    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }
    
    var _data = {
        firstName: document.getElementById("fname").value,
        lastname: document.getElementById("lname").value,
        email: document.getElementById("email").value,
        password: password
    };
    
    fetch('/signup', {
        method: "POST",
        body: JSON.stringify(_data),
        headers: {"Content-type": "application/json; charset=UTF-8"}
    })
    .then(response => {
        if (response.ok) {
            alert("Signup successful! Please login.");
            window.open("index.html", "_self");
        } else {
            return response.json().then(data => {
                throw new Error(data.error);
            });
        }
    })
    .catch(e => {
        alert("Signup failed: " + e.message);
    });
}