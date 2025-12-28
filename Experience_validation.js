function isValidExperience(exp, dob) {
    let age = calculateAge(dob);
    if (exp < 0) return false;
    if (exp > age - 10) return false;
    return true;
}
