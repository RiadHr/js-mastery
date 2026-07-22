import fs from "node:fs";

console.log("1 - start")
const data = fs.readFileSync("expenses.json", "utf-8")
console.log("2- file read done ")
console.log("3 - end")