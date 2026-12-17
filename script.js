function validate(login, password) {
    return login.trim().length >= 3 && password.length >= 8;
}

function passwordsMatch(password, repeatPassword) {
    return password === repeatPassword;
}
