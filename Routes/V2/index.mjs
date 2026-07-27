import express from "express"

const Router = express.Router()



Router.get("/comment", (req, res) =>{
    res.send("geted v2 comment")
})


Router.post("/comment", (req, res) =>{
    res.send("created! v2 comment")
})


Router.put("/comment",(req, res) =>{
    res.send("edited v2 comment")
})


Router.delete("/comment", (req, res) =>{
    res.send("deleted v2 comment")
})

export default Router
