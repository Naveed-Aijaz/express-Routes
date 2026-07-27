import express from "express";
 
 



const Router = express.Router()

Router.get("/comment", (req, res) =>{
    res.send("geted comment V1!")
})

Router.post("/comment", (req, res) =>{
    res.send("created V1 comment")
})

Router.put("/comment", (req, res) =>{
    res.send("edited V1 comment")
})

Router.delete("/comment", (req, res) =>{
    res.send("deleted! v1 comment")
})


export default Router