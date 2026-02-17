const jwt=require('jsonwebtoken')


const identifyUser=async(req,res,next)=>{
    const token=req.cookies.token

    if(!token){
        return res.status(401).json({
            message:"Token not found. Not Authorized"
        })
    }
    
    let decoded

    try{
        decoded=jwt.verify(token,process.env.JWT_SECRET)
        console.log(decoded)
        
    }catch(err){
        return res.status(401).json({
            message:"Unauthorized access"
        })
    }

    req.user=decoded
    next()

}

module.exports=identifyUser