function isValidTCKN(tckn) {
    // Must be exactly 11 digits
    if (!/^\d{11}$/.test(tckn)) {
        return false;
    }

    // Cannot start with 0
    if (tckn[0] === "0") {
        return false;
    }

    let digits = tckn.split("").map(Number);

    // 10th digit check
    let oddSum = digits[0] + digits[2] + digits[4] + digits[6] + digits[8];
    let evenSum = digits[1] + digits[3] + digits[5] + digits[7];
    let digit10 = ((oddSum * 7) - evenSum) % 10;

    if (digit10 !== digits[9]) {
        return false;
    }

    // 11th digit check
    let totalSum = digits.slice(0, 10).reduce((a, b) => a + b, 0);
    let digit11 = totalSum % 10;

    if (digit11 !== digits[10]) {
        return false;
    }

    return true;
}
