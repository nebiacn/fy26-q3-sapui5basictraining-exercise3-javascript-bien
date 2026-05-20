// Main Logic

var number = 789;

if (number > 999 || number < 0){ log("Please make sure input is within allowed range (0-999)."); }
else {
        let aNumberArray = Array.from(String(Math.abs(number)), Number);
        let ones = aNumberArray.pop();            
        let tens = aNumberArray.pop();
        let hundreds = aNumberArray.pop();
        let hundredsWord = getNumberWord(hundreds);
        let tensWord = "";
        let onesWord = getNumberWord(ones);
        
        if (tens > 1) {
            tensWord = getTensWord(tens);
        }
        else if (tens == 1) {
            tensWord = getTensWordBelow20(ones);
            onesWord = "";            
        }

        const wholeWord =   (hundredsWord? hundredsWord + " Hundred" : "") +
                            (tensWord ? " " + tensWord : "") + 
                            (onesWord ? " " + onesWord : "");
        log(wholeWord);
    } 

// Functions

function log(msg) {
    console.log(msg);
}

function getNumberWord(number) {
    switch (number){
        case 0:
            return word = "";
            break;
        case 1:
            return word = "One";
            break;
        case 2:
            return word = "Two"; 
            break; 
        case 3:
            return word = "Three";
            break;
        case 4:
            return word = "Four";
            break;
        case 5:
            return word = "Five";
            break;
        case 6:
            return word = "Six";
            break;
        case 7:
            return word = "Seven";
            break;
        case 8:
            return word = "Eight";
            break;
        case 9:
            return word = "Nine";
            break;
        case undefined:
            return word = "";
            break;
        default:
            console.log("Incorrect input.");
            break;
    }
}

function getTensWord(number) {
    switch (number){
        case 0:
            return word = "";
            break;
        case 1:
            break;
        case 2:
            return word = "Twenty";  
            break;
        case 3:
            return word = "Thirty";
            break;
        case 4:
            return word = "Forty";
            break;
        case 5:
            return word = "Fifty";
            break;
        case 6:
            return word = "Sixty";
            break;
        case 7:
            return word = "Seventy";
            break;
        case 8:
            return word = "Eighty";
            break;
        case 9:
            return word = "Ninety";
            break;
        case undefined:
            return word = "";
            break;        
        default:
            console.log("Incorrect input.");
            break;            
    }
}

function getTensWordBelow20(number) {
    switch (number){
        case 0:
            return word = "Ten";
            break;
        case 1:
            return word = "Eleven";
            break;
        case 2:
            return word = "Twelve";  
            break;
        case 3:
            return word = "Thirteen";
            break;
        case 4:
            return word = "Fourteen";
            break;
        case 5:
            return word = "Fifteen";
            break;
        case 6:
            return word = "Sixteen";
            break;
        case 7:
            return word = "Seventeen";
            break;
        case 8:
            return word = "Eighteen";
            break;
        case 9:
            return word = "Nineteen";
            break;
        default:
            console.log("Incorrect input.");
            break;                         
    }
}