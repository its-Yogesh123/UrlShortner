const URL=require("../models/url");
const shortid=require('shortid');
async function handleGenerateNewShortID(req,res){
    const body=req.body;
    const shortId=shortid();
    if(!body) return res.status(400).json({msg:"Error Please Provide URL"}); 
    await URL.create({
        shortId:shortId,
        redirectURL:body.URL,
        visitedHistory:[],
        createdBy:req.user._id,
    });
    return res.status(201).render("index",{Id:shortId}); 
    }
// async function handleGetUser(req,res){
//     const id=req.params.shortid;
//     const data=await URL.findOneAndUpdate({
//         id
//     },{$push:{
//         visitedHistory:Date.now()
//     }});
//     return res.redirect(data.redirectURL);
// }
module.exports={
    handleGenerateNewShortID
};