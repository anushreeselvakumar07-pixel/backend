let accessroles=(...roles)=>(req,res,next)=>{
if(!roles.includes(req.user.role)){
    return res.json({msg:"Access Denied"})
}
next();
}
module.exports=accessroles