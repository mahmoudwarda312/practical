
// Change Dark and Light Mode

let themeBtn = document.getElementById("themeBtn");

themeBtn.onclick = function () {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        themeBtn.textContent = "Dark Mode";
    } else {
        themeBtn.textContent = "Light Mode";
    }
};

// Welcome Message

let welcomeBtn = document.getElementById("welcomeBtn");

welcomeBtn.onclick = function () {
    alert("Welcome to my Portfolio!");
};
