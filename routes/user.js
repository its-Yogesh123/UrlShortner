const express=require("express");
const {handleSignUP,handleLogin}=require("../controller/user");
const router=express.Router();
router.get("/",(req,res)=>{
    return res.render("signup");
})
router.get("/login",(req,res)=>{
    return res.render("login");
})
router.post("/signup",handleSignUP);
router.post("/login",handleLogin);
module.exports=router;