// Race numbers are assigned randomly. Here's one way to do it:
let raceNumber = Math.floor(Math.random() * 1000);

// Create a variable that indicates whether a runner registered early or not.
// Set it equal to a Boolean value. You’ll change this later as you test different runner conditions.
var earlyRegister = true;
var runnersAge = 50;

// Create a control flow statement that checks whether the runner is an adult AND registered early.
// Add 1000 to their raceNumber if this is true.
if (runnersAge >= 18 && earlyRegister) {
    raceNumber = raceNumber + 1000;
}

// Create a separate control flow statement below the first (starting with if again). 
// This statement will check age and registration time to determine race time.
// For runners 18 and over who registered early, log a statement to the console telling them that they will race at 9:30 am.
// Include their raceNumber.

if (runnersAge >= 18 && earlyRegister) {
    console.log(`You will race at 9:30 am. Here is your racenumber: ${raceNumber}`);
}

// “Late adults run at 11:00 am”
// Since we already checked for early adults we can write a statement like this:
// else if runner is 18 and over AND did not register early they will race at 11:00am

else if (runnersAge >= 18 && earlyRegister !== true){
    console.log(`You will race at 11:30 am. Here is your racenumber: ${raceNumber}`);
}

// “Youth registrants run at 12:30 pm (regardless of registration)”
// For people who are under 18, log a statement to the console telling them that they will race at 12:30 pm. Include their raceNumber.
else console.log(`Youth registrants run at 12:30 pm. Here is your racenumber: ${raceNumber}`);
