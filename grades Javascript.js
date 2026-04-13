var readLineSync = require("readline-sync");

// Variable setup exactly like the professor's example
var currentAvg = 0;
var examScore = 0;
var finalAvg = 0;
var receiveInput = true;

// Get the current grade once at the start
currentAvg = readLineSync.questionFloat("Current Grade: ");

while (receiveInput) {
    // 1. Ask the 'continue' question first (just like the image)
    var choice = readLineSync.question("Test a final exam score? (y/n): ");

    if (choice == "y") {
        // 2. Get hypothetical score
        examScore = readLineSync.questionFloat("Enter exam score: ");

        // 3. Validation: check if score is between 0 and 100
        if (examScore >= 0 && examScore <= 100) {
            
            // 4. Calculate 25% weight for final
            finalAvg = (currentAvg * 0.75) + (examScore * 0.25);

            // 5. Letter Grade Logic
            var letter = "F";
            if (finalAvg >= 90) { letter = "A"; }
            else if (finalAvg >= 80) { letter = "B"; }
            else if (finalAvg >= 70) { letter = "C"; }
            else if (finalAvg >= 60) { letter = "D"; }

            // 6. Trend check
            var trend = "stayed the same";
            if (finalAvg > currentAvg) { trend = "improved"; }
            else if (finalAvg < currentAvg) { trend = "declined"; }

            // Show result
            console.log("Final Grade: " + finalAvg.toFixed(2) + " (" + letter + ")");
            console.log("Your grade " + trend + ".");
            
        } else {
            console.log("Invalid score. Please enter 0-100.");
        }

    } else {
        // Stop the loop if they don't type 'y'
        receiveInput = false;
    }
}

console.log("Program complete.");
