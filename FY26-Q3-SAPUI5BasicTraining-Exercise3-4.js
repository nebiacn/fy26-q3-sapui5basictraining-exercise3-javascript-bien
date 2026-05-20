// Main Logic
let side1 = 5;
let side2 = 6;
let side3 = 7;

if (typeof side1 === 'number' &&
    typeof side2 === 'number' &&
    typeof side3 === 'number' ) {
    let perimeterTriangle = fnGetPerimeterTriangle(side1, side2, side3);
    let separatorComma = ", ";
    let msg = "The perimeter of a triangle of sides (" + side1 + separatorComma + side2 + separatorComma + side3 + ") units is " + perimeterTriangle + " units.";
    fnLog(msg);
}

else {
    fnLog("Invalid input. Please use numbers for all sides.");
}

// Functions

function fnLog(msg) {
    console.log(msg);
}

function fnGetPerimeterTriangle(side1, side2, side3) {
    return perimeter = side1 + side2 + side3;
}
    