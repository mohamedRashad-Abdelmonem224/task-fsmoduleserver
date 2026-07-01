const fs = require("fs");
const { readFile } = require("fs").promises; 
const path = require("path");
const filepath = path.join(__dirname, "../data/grade.json");

async function readgrade() {
    try {
        const data = await readFile(filepath, "utf-8");
        const grade = JSON.parse(data); 
        return grade; 
    } catch (error) {
        console.log(`erroris:${error}`); 
    }
}
module.exports = readgrade;
