// const http=require('http');
// const express=require('express');
// const urlRoute=require('./routes/url');
// const URL=require("./models/url")
// const {connectMongoDB}=require("./connect");
// const PORT=8000;
// const app=express();
// // connection
// connectMongoDB("mongodb://127.0.0.1:27017/short-url");
// // Routes
// app.use(express.urlencoded({extended:false}));
// app.use("/url",urlRoute);
// app.get("/:shortId",async (req,res)=>{
//     const shortId=req.params.shortId;
//     const data1=await URL.findOneAndUpdate({
//         shortId
//     },{$push:{
//         visitedHistory:Date.now()
//     }});
//     res.redirect(data1.redirectURL);
// });
// app.listen(PORT,()=>{console.log(`Server Started at : ${PORT}`)});