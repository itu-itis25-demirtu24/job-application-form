function calculateAge(date) {
    let birth = new Date(date);
    let today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    let m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
        age--;
    }
    return age;
}

function isValidDOB(date) {
    let age = calculateAge(date);
    return age > 17 && age < 36;
}
