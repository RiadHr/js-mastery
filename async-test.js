import fs from "node:fs";

console.log("1 - start");
fs.readFile("expenses.json", "utf-8", (err, data) => {
    console.log("2 - file read done");
});
console.log("3 - end");