function validate(login, password) {
    return login.trim().length >= 3 && password.length >= 8;
}

function passwordsMatch(password, repeatPassword) {
    return password === repeatPassword;
}

const form = document.getElementById("loginForm");
const login = document.getElementById("login");
const password = document.getElementById("password");
const result = document.getElementById("result");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (validate(login.value, password.value)) {
        result.textContent = "Логин и пароль подходят по длине.";
    } else if (login.value.trim().length < 3) {
        result.textContent = "Логин слишком короткий.";
    } else {
        result.textContent = "Пароль слишком короткий.";
    }
});

form.addEventListener("input", function () {
    result.textContent = "";
});
