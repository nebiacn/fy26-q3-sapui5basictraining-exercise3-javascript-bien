// Main Logic

var countHeight = 5;
var word = "";
var countLines = countHeight;

if (countHeight > 0) {
while (countLines > 0) {    
    let countSpaces = countHeight - countLines;
    while (countSpaces > 0){
        word = word + " ";
        countSpaces -= 1;
    }      

    let countStars = countLines;    
    while (countStars > 0) {        
        word = word + "*";
        countStars -= 1.
    }
    
    console.log(word);
    word = "";
    countLines -= 1.
} }
else {
    console.log("Invalid entry. Please enter a positive integer.")
}