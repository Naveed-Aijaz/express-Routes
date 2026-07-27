import express from "express";
import { v1Routes, v2Routes } from "./Routes/index.mjs";

const PORT = 5002;

const app = express()

app.get("/", (req, res) =>{
    res.send({
       message: "hello"

    })
})


app.get("/about", (req, res) =>{
    res.send(
        {
            "name": "hero",
            "age": "50"


        }
    )
})

app.post("/user", (req, res) =>{
    res.send("user created")
})

app.use("/api/v1", v1Routes)
app.use("/api/v2", v2Routes)

app.listen(PORT, () => console.log("server runnnig on localhost"))