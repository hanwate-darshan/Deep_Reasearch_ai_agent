import express from "express"
import dotenv from "dotenv"
import llm from "./config/llm.js"
import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import graph from "./graph.js";
dotenv.config()

const app = express()
const port = process.env.PORT

app.use(express.json())



app.get("/health", (req, res) => {
    return res.json({ "message": "healthy" })
})


app.post("/chat", async (req, res) => {
    const { prompt } = req.body
    const aiMsg = await graph.invoke({messages:[{role:"user",content:prompt}]});
    console.log(aiMsg.messages[aiMsg.messages.length-1]?.content)
    return res.json({response:aiMsg.messages[aiMsg.messages.length-1]?.content})
})


app.listen(port, () => {
    console.log(`Servar Started at ${port}`)
})