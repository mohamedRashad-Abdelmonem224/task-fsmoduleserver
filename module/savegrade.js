const fs = require("fs");
const { writeFile } = require("fs").promises; 
const path = require("path");
const filepath = path.join(__dirname, "../data/grade.json");

async function savegrade(grade) {
    try {
        await writeFile(filepath, JSON.stringify(grade, null, 2), "utf-8");
        return grade;
    } catch (error) {
        console.log(`Error in savegrade: ${error.message}`);
    }
}
module.exports = savegrade;
