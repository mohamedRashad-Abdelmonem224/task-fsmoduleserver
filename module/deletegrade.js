const readgrade = require("./readgrade");
const savegrade = require("./savegrade");

async function deletegrade(id) {
    try {
        const grade = await readgrade() || [];
        const index = grade.findIndex((item) => item.id === id); 
        
        if (index === -1) {
            console.log("Grade not found");
            return;
        }
        
        grade.splice(index, 1);
        await savegrade(grade);
        console.log("Deleted grade successfully");
    } catch (error) {
        console.log(`Error in deletegrade: ${error.message}`);
    }
}
module.exports = deletegrade;
