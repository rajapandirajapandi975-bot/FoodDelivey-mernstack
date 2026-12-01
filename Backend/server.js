const express = require("express")
const cors = require("cors")

const connectDB = require("./config/db")
const dotenv = require("dotenv")

dotenv.config()
connectDB()

const customerRoutes = require("./routes/customerRoutes")
const restaurantRoutes = require("./routes/restaurantRoutes")

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/customers", customerRoutes)
app.use("/api/restaurants", restaurantRoutes)


app.listen(5001,()=>{
    console.log("Server is running on port 5001")
})