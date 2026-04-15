//Signup
document.getElementById("signup")?.addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let pass = document.getElementById("pass").value;
    let confirmPass = document.getElementById("confirmPass").value;

    if (pass.length < 6) {
    alert("Password must be at least 6 characters");
    return;
}

    if (pass != confirmPass) {
        alert("Password not match");
        return;
    }

    let user = {
        name: name,
        email: email,
        password: pass
    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Signup done");
    window.location.href = "login.html";
});

//Login
document.getElementById("login")?.addEventListener("submit", function(e) {
    e.preventDefault();

    let email = document.getElementById("email").value;
    let pass = document.getElementById("pass").value;

    let data = JSON.parse(localStorage.getItem("user"));

    if (data == null) {
        alert("First signup");
        return;
    }

    if (email == data.email && pass == data.password) {
        alert("Login success");
        window.location.href = "home.html";
    } else {
        alert("Wrong details");
    }
});

// HOME PAGE CHECK
if (window.location.pathname.includes("home.html")) {
    let data = JSON.parse(localStorage.getItem("user"));

    if (data == null) {
        window.location.href = "login.html";
    } else {
        document.getElementById("user").innerText = "Hello " + data.name;
    }
}

// LOGOUT
function logout() {
    localStorage.removeItem("user");
    window.location.href = "login.html";
}