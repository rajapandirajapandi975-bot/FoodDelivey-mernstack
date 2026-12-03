const express = require("express")
const cors = require("cors")
const app = express()

const connectDB = require("./config/db")
const dotenv = require("dotenv")

dotenv.config()
connectDB()

const customerRoutes = require("./routes/customerRoutes")
const restaurantRoutes = require("./routes/restaurantRoutes")
const authCustomerRoutes=require("./routes/authCustomerController")
const authRestaurantRoutes=require("./routes/authRestaurantRoutes")
const errormiddleware=require("./middleware/errorHandlingMiddleware")

app.use(cors())
app.use(express.json())

app.use("/api/customers", customerRoutes)
app.use("/api/restaurants", restaurantRoutes)
app.use("/api/authCustomer",authCustomerRoutes)
app.use("/api/authRestaurant",authRestaurantRoutes)
app.use(errormiddleware)

app.listen(5001,()=>{
    console.log("Server is running on port 5001")
})