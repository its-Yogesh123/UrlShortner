const User=require("../models/user");  
const {setUser}=require("../service/auth");
const{v4:uuidv4}=require("uuid");
async function handleSignUP(req,res){     // get data and store in DB
    const body=req.body;
    if(!body)return res.json({msg:"Enter Form Data"});
    await User.create({
        name:body.name,
        email:body.email,
        password:body.password
    });
    return res.status(201).render("signup",{
        status:"Success",
    });
}
// //  State full aithentication
// async function handleLogin(req,res){    // check email and password
//     const {email,password}=req.body;
//     const user=await User.findOne({email,password});
//     if(!user){
//         return res.redirect("/user/login",{
//             error:"Not Found",
//         });
//     }
//     const sessionId=uuidv4();     // creating session id using uuidV4
//     setUser(sessionId,user);
//     res.cookie("uid",sessionId);   // here creating  a Cookie
// // after runnin check via inspect there willl be a cookie in res page after login
//     return res.redirect("/test");   // redirecting the dashboard page
// }
// // state less authentication
async function handleLogin(req,res){    // check email and password
    const {email,password}=req.body;
    const user=await User.findOne({email,password});
    if(!user){
        return res.redirect("/user/login",{
            error:"Not Found",
        });
    }
    const token=setUser(user);
    res.cookie("uid",token);   // here creating  a Cookie and inserting the token
    return res.redirect("/test");   // redirecting the dashboard page
}
module.exports={
    handleSignUP,
    handleLogin
}