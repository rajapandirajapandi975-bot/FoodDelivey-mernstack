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
const foodRoutes = require("./routes/foodRoutes");
const errormiddleware=require("./middleware/errorHandlingMiddleware")
const limit=require("./middleware/ratelimitmiddleware")

const allowedorigins=["http://localhost:5173","https://food-delivey-mernstack-5c7j.vercel.app"]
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

app.use(cors(corsOption))
app.use(express.json())

app.use(limit)
app.use("/api/customers",limit, customerRoutes)
app.use("/api/restaurants",limit, restaurantRoutes)
app.use("/api/auth/customers",limit,authCustomerRoutes)
app.use("/api/auth/restaurants",limit,authRestaurantRoutes)
app.use("/api/foods", foodRoutes);
app.use(errormiddleware)

app.listen(5001,()=>{
    console.log("Server is running on port 5001..")
})