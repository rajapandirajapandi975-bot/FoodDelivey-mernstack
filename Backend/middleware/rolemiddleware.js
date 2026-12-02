const authorizedrole=(...allowedRoles)=>{
    return(req,res,next)=>{
        if(!req.customer){
            return res.status(401).json({
                success:false,
                message:"Authentication Required"
            })
        }
        if(!allowedRoles.includes(req.customer.role)){
            return res.status(403).json({
                success:false,
                messgae:"you dont have permisson to access this resource"
            })
        }
        next();
    }
}
module.exports=authorizedrole;