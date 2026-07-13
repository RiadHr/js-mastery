import fs from "node:fs";

function createTracker(fileName) {
    let expenses =[]
    if (fs.existsSync(fileName)){
        try{
            const data = fs.readFileSync(fileName, "utf-8"); // returns a STRING
            expenses = JSON.parse(data); 
        } catch(e) {
            // console.error("Failed to read expenses file: " + e.message);
            const backupName = fileName + "." + Date.now() + ".broken"
            fs.renameSync(fileName,backupName)
            console.error(`Could not parse ${fileName} (${e.message}). ` +
                `Backed it up as ${backupName} and starting fresh.`)
            expenses = []

        }
        
    }
    // else {
    //     console.log("the doesn't exist")
    // }

    // let expenses = [] milestone 1
    
    function add(label,amount){
        expenses.push({label,amount});
        const data = JSON.stringify(expenses);                   // array → string
        fs.writeFileSync(fileName, data);
    }

    function list(){
        return expenses;
    }

    function total(){
        let sum = 0;
        for (let expense of expenses ){
            // console.log("expense: "+expense+"\nexpense.label: "+expense.label+"\nexpense.amount: "+expense.amount);
            sum = sum + expense.amount;
        }
        return sum;
    }

    function summary(){
        return " the total: "+total();
    }

    function remove() {
        expenses.pop()
        const data  = JSON.stringify(expenses)
        fs.writeFileSync(fileName, data);
    }

    return {add: add, list: list, total: total,summary: summary, remove: remove}

}

export {createTracker};