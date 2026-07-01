const readgrade = require("./readgrade");
const savegrade = require("./savegrade");

async function addgrade(name, subject, statue, gradeValue) { 
    try {
        const gradesList = await readgrade(); 
        
       
        let newGrade = {
            id: gradesList.length > 0 ? gradesList[gradesList.length - 1].id + 1 : 1,
            name,
            subject,
            statue,
            grade: gradeValue
        };
        gradesList.push(newGrade);
        await savegrade(gradesList);
        console.log("Grade added successfully!");
        return newGrade;
    } catch (error) {
        console.log(`Error in addgrade: ${error.message}`);
    }
}

module.exports = addgrade;
