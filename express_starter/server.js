import express from "express"
import { createTracker } from "../tracker.js"

const app = express()
const tracker = createTracker("expenses2.json")
await tracker.load()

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

app.listen(3000,()=>{
    console.log("Server running on http://localhost:3000");
})