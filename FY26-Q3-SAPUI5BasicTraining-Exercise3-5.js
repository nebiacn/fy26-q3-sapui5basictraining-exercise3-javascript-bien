// Main Logic
var color =  ["Blue ", "Green", "Red", "Orange", "Violet", "Indigo", "Yellow "]; 
var o = ["th","st","nd","rd"];

let currentPosition = "";

for (let index = 1; index <= color.length; index++) {
    if (index >= o.length) {
        currentPosition = o[0];  // th
    }
    else {
        currentPosition = o[index];
    }

    let msg = index + currentPosition + " choice is " + color[index-1];

    fnLog(msg);
}

// Functions
function fnLog(msg) {
    console.log(msg);
}