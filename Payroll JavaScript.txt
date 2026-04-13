var readLineSync = require("readline-sync");

var payrollData = [];
var enteringEmployees = true;

console.log("--- INFO 300: Payroll ---");

while (enteringEmployees) {
    var name = readLineSync.question("\nName: ");

    // Wage Validation
    var wage = -1;
    while (wage <= 0) {
        wage = readLineSync.questionFloat("Wage ($): ");
        if (wage <= 0) console.log("Must be > 0");
    }

    // Hours Validation
    var hours = -1;
    while (hours < 0 || hours > 80) {
        hours = readLineSync.questionFloat("Hours (0-80): ");
        if (hours < 0 || hours > 80) console.log("Must be 0-80");
    }

    // Calculations
    var regHrs = Math.min(hours, 40);
    var otHrs = Math.max(0, hours - 40);
    var regPay = regHrs * wage;
    var otPay = otHrs * (wage * 1.5);
    var total = regPay + otPay;

    // Save to Array
    payrollData.push({
        name: name,
        hours: hours,
        regPay: regPay,
        otPay: otPay,
        total: total
    });

    // Check minimum requirement of 3 employees
    if (payrollData.length >= 3) {
        var choice = readLineSync.question("More? (y/n): ");
        if (choice.toLowerCase() !== 'y') enteringEmployees = false;
    } else {
        console.log(`Count: ${payrollData.length}/3`);
    }
}

// Final Report
console.log("\n--- REPORT ---");
var topEarner = payrollData[0];

payrollData.forEach(function(e) {
    console.log(`${e.name} | Hrs: ${e.hours} | Total: $${e.total.toFixed(2)}`);
    if (e.total > topEarner.total) topEarner = e;
});

console.log(`\nHIGHEST PAID: ${topEarner.name} ($${topEarner.total.toFixed(2)})`);
