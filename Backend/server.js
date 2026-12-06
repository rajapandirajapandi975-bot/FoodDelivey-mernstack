const express = require("express")
const cors = require("cors")
const app = express()

const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()
connectDB()

const customerRoutes = require("./routes/customerRoutes")
const restaurantRoutes = require("./routes/restaurantRoutes")
const authCustomerRoutes=require("./routes/authCustomerRoutes")
const authRestaurantRoutes=require("./routes/authRestaurantRoutes")
const errormiddleware=require("./middleware/errorHandlingMiddleware")

const allowedorigins=["http://localhost:5173"]
const corsOption={
    origin:function(origin,callback){
        if(!origin){
        return callback(null,true)
    }
    if(allowedorigins.includes(origin)){
        callback(null,true)
    }else{
        callback(new Error("Not allowed by CORS"))
    }
},
methods:["GET","POST","PUT","DELETE","PATCH"],
allowedHeaders:["content-Type","Authorization"]
}

app.use(cors())
app.use(express.json())

app.use("/api/customers", customerRoutes)
app.use("/api/restaurants", restaurantRoutes)
app.use("/api/auth/customers",authCustomerRoutes)
app.use("/api/auth/restaurants",authRestaurantRoutes)
app.use(errormiddleware)

app.listen(5001,()=>{
    console.log("Server is running on port 5001")
})