const getHealth=(req,res)=>{
    res.status(200).json({
        status:"success",
        message:"backend working properly",
        project:"clearprofit",
        timestamp:new Date().toISOString()
        
    })
}
    
module.exports={getHealth};