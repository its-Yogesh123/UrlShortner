const http=require('http');
const path=require("path");
const cookieParser=require("cookie-parser");
const express=require('express');
const urlRoute=require('./routes/url');
const userRoute=require("./routes/user");
const URL=require("./models/url");
const {connectMongoDB}=require("./connect");
const {onlyLoggedin}=require("./middlewares/auth");
const PORT=8000;
const app=express();
// connection
connectMongoDB("mongodb://127.0.0.1:27017/short-url");
// setEngind
app.set("view engine","ejs");
app.set("views",path.resolve("./views"));
// Routes
app.use(express.urlencoded({extended:false}));
app.use(cookieParser());
app.use("/url",onlyLoggedin,urlRoute);
app.use("/user",userRoute);
app.get("/url/:shortId",async (req,res)=>{
    const shortId=req.params.shortId;
    const data1=await URL.findOneAndUpdate({
        shortId
    },{$push:{
        visitedHistory:Date.now()
    }});
    res.redirect(data1.redirectURL);
});
app.get("/test",onlyLoggedin,async(req,res)=>{
    const allURLS=await URL.find({createdBy:req.user?._id});
    return res.render("index",{
        urls:allURLS  // can send variable   // working
    });
});
app.listen(PORT,()=>{console.log(`Server Started at : ${PORT}`)});