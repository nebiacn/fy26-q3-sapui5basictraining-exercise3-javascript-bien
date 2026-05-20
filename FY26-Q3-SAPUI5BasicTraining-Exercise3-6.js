// Main Logic

var record = [{ 
  "Name":"Gibo", 
  "Age":16, 
  "SkillSet" : [{ 
    "Skill":"SAP UI5" 
  },{ 
    "Skill":"SAP HANA" 
  }] 
}, { 
  "Name":"Patrick", 
  "Age":22, 
  "SkillSet" : [{ 
    "Skill":"SAP UI5" 
  }, { 
    "Skill":"SAP HANA" 
  }, { 
    "Skill":"SAP ABAP" 
  }] 
}, { 
  "Name":"MJ", 
  "Age":24, 
  "SkillSet" : [{ 
    "Skill":"SAP HANA" 
  }] 
}]; 

let strongestEntry = [];

record.forEach(function (currentEntry) {
  let numOfSkillsCurr = fnGetNumOfSkills(currentEntry);
  let numOfSkillsPrev = fnGetNumOfSkills(strongestEntry);

  if (numOfSkillsCurr > numOfSkillsPrev ||
      numOfSkillsPrev === undefined ) {
    strongestEntry = currentEntry;
  }
})

let msg = "Name: " + strongestEntry.Name + "\n" +
          "Age: " + strongestEntry.Age;
fnLog(msg);

// Function
function fnLog(msg) {
    console.log(msg);
}

function fnGetNumOfSkills(entry){
  if (entry !== undefined){
    let skillSet = entry.SkillSet;
    if (skillSet !== undefined){
      return skillSet.length;
    }
  }
}