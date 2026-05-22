const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const router = require("./routes/userRouter")
const app = express()
const PORT = process.env.PORT || 7000

app.use(express.json())
app.use("/api", router)



mongoose.connect(process.env.MONGOO_URL)
.then(()=>{
    console.log("DB connected")
    app.listen(PORT, ()=>{
        console.log(`Server is running on port: ${PORT}`)
    })
})
.catch((error)=>
    console.log("Server Error is ",error)
)

