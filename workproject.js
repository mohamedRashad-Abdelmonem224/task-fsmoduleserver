const readgrade = require("./module/readgrade");
const addgrade = require("./module/addgrade");
const deletegrade = require("./module/deletegrade");
const updategrade = require("./module/updategrade");

async function main() {
    console.log("=====grade=========");
  console.log(JSON.stringify(await readgrade(), null, 2));
    await addgrade("mohamed", "Math", "Success", 95);
     await updategrade(1, "Ahmed");
    await deletegrade(1);
}

main();
