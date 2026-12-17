function validate(login, password) {
    return login.trim().length >= 3 && password.length >= 8;
}
