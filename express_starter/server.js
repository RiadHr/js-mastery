import express from "express"
import { createTracker } from "../tracker.js"
import path from "node:path";
import { fileURLToPath } from "node:url";

/// this solve if expenses.json is not in 
/// the current path where we run node server.js
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const fileName = path.join(__dirname, "..", "expenses.json");

const app = express()
const tracker = createTracker(fileName)
console.log("tracker : "+ tracker)
await tracker.load()
console.log("tracker list : "+tracker.list())

app.use(express.json())

app.get("/expenses", (request, response)=> {
    const expenses = tracker.list()
    response.json(expenses)
})

app.get("/expenses/total", (request, response)=> {
    const total = tracker.total()
    response.json(total)
})

app.post("/expenses", async (request, response)=>{ 
    const {label , amount} = request.body
    console.log("label = "+label + "\n amount = " +amount )
    if (!label  || typeof(amount)!== "number") {
        return response.status(400).json({error: " label (string) and amount (number) are required"})
    }
    await tracker.add({label,amount})
    response.status(201).json({label, amount})          

})

app.get("/expenses/:index",(req,res) => {
    console.log("expenses : "+ tracker.list())
    const index = Number(req.params.index)
    console.log("index : "+ index)
    const expense = tracker.list()[index]

    if(!expense) {
        return res.status(404).json({"error" : "expense not found"})
    }
    res.json(expense)
})

app.use((err, req, res, next) => {
    console.error(err.stack)
    res.status(500).json({"error" : "an internal error"})
})
app.listen(3000,()=>{
    console.log("Server running on http://localhost:3000");
})