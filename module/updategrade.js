const readgrade = require("./readgrade");
const savegrade = require("./savegrade");

async function updategrade(id, name) {
    try {
        if (!name) {
            console.log("Invalid data: name is required");
            return;
        }
        const gradesList = await readgrade() || []; 
        const gradeTarget = gradesList.find((item) => item.id === id);

        if (!gradeTarget) {
            console.log("Grade to update not found");
            return;
        }
        gradeTarget.name = name;
        await savegrade(gradesList);
        console.log("Updated grade successfully!");
    } catch (error) {
        console.log(`Error is: ${error.message}`);
    }
}
module.exports = updategrade;
