const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});



function getAbsoluteValue(num) {
    return Math.abs(num);
}


function getPowerValue(base, exponent) {
    return Math.pow(base, exponent);
}



function calculateSquareRoot(num) {
    return Math.sqrt(num);
}


function getMinValue(num) {
    return Math.min(...num);
}


function getMaxValue(num) {
    return Math.max(...num);
}


function getRandomValue(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}


function getRoundValue(num) {
    return Math.round(num);
}


function calculator(operation, a, b) {
    if (operation === "absolute value") return getAbsoluteValue(a);
    if (operation === "power") return getPowerValue(a, b);
    if (operation === "square root") return calculateSquareRoot(a);
    if (operation === "min") return getMinValue([a, b]);
    if (operation === "max") return getMaxValue([a, b]);
    if (operation === "random") return getRandomValue(a, b);
    if (operation === "round") return getRoundValue(a);
    return "Invalid operation";
}



rl.question(
    "Choose operation (absolute value, power, square root, min, max, random, round): ",
    function (operation) {

        rl.question("Enter first number: ", function (num1) {

            rl.question("Enter second number (or press enter for abs): ", function (num2) {

                let a = Number(num1);
                let b = Number(num2);

                let result;

                if (operation === "abs") {
                    result = calculator(operation, a);
                } else {
                    result = calculator(operation, a, b);
                }

                console.log("Result:", result);

                rl.close();
            });
        });
    }
);  