// import fs from "node:fs";
import fs from "node:fs/promises"
import { existsSync , renameSync } from "node:fs";

function createTracker(fileName) {
    let expenses =[]
    // if (fs.existsSync(fileName)){
    //     try{
    //         const data = fs.readFileSync(fileName, "utf-8"); // returns a STRING
    //         expenses = JSON.parse(data); 
    //     } catch(e) {
    //         // console.error("Failed to read expenses file: " + e.message);
    //         const backupName = fileName + "." + Date.now() + ".broken"
    //         fs.renameSync(fileName,backupName)
    //         console.error(`Could not parse ${fileName} (${e.message}). ` +
    //             `Backed it up as ${backupName} and starting fresh.`)
    //         expenses = []
    //     }
        
    // }
    // else {
    //     console.log("the doesn't exist")
    // }

    // let expenses = [] milestone 1

    async function load() {
        if (existsSync(fileName)){
            try{
                const data = await fs.readFile(fileName, "utf-8");
                expenses = JSON.parse(data)
            }
            catch(e) {
                console.log("error : "+ e)
                const backupname = fileName + "." + Date.now()+ ".broken"
                renameSync(fileName,backupname)
                console.error(`Could not parse ${fileName} (${e.message}). ` +
                    `Backed it up as ${backupname} and starting fresh.`)
                expenses = []
            }
        }
    }
    
    
    async function add(expense){
        // throw new Error("boom")
        const {label, amount} = expense
        expenses.push({label, amount});
        const data = JSON.stringify(expenses);                   // array → string
        await fs.writeFile(fileName, data);
    }

    function list(){
        return expenses;
    }

    function total(){
        return expenses.reduce((sum,expense) => sum + expense.amount ,0)

        // return expenses.reduce((sum, expense,expenses)=>sum + expense.amount)
    }

    function summary(){
        return " the total: "+total();
    }

    async function remove() {
        expenses.pop()
        const data  = JSON.stringify(expenses)
        await fs.writeFile(fileName, data);
    }

    function expensesOver(min){
        return expenses.filter((expense)=> expense.amount > Number(min))
    }

    function labels() {
        return expenses.map((expense) => expense.label)
    }

    function totalOver(min){
        return expenses.filter((expense)=> expense.amount > Number(min)).reduce((sum,expense)=> sum + expense.amount, 0)
    }

    function addTag(index, category){
        const original = expenses[index]
        return {...original,category}
    }

    return {add: add, list: list, total: total,summary: summary, remove: remove, expensesOver: expensesOver, labels: labels, totalOver: totalOver, addTag: addTag, load: load }

}

export {createTracker};