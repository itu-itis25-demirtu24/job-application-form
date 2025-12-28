function isValidFullName(name) {
    if (name.length < 6) return false;
    if (/\d/.test(name)) return false;
    return true;
}
