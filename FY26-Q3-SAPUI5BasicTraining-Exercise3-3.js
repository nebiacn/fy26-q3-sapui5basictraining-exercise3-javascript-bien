// Main Logic
var height = 5;
var lineMsg = "";

if (height%2 == 1) {
    for (let currentHeight = 1; currentHeight <= height; currentHeight++) {
        let firstStarPos = currentHeight;
        let secondStarPos = height - (currentHeight - 1);
        for(let currentPos = 1; currentPos <= height; currentPos++){
            if (currentPos == firstStarPos || currentPos == secondStarPos) {
                lineMsg = lineMsg + "*";
            }
            else {
                lineMsg = lineMsg + " ";
            }            
        }
        fnLog(lineMsg);
        lineMsg = "";
    }
}
else {
    fnLog("Invalid input. Enter an odd integer.")
}

// Functions

function fnLog(msg) {
    console.log(msg);
}
