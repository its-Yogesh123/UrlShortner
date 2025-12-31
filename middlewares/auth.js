const {getUser}=require("../service/auth");
async function onlyLoggedin(req,res,next){
    const useruid=req.cookies?.uid;    // firts install cookie-parser
    if(!useruid) return res.redirect("/user/login");
    const user=getUser(useruid);
    if(!user)return res.redirect("/user/login");
    req.user=user;
    next();
}
module.exports={
    onlyLoggedin,
};