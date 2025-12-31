const express=require('express');
const {handleGenerateNewShortID}=require("../controller/url");
const router=express.Router();
router.post("/",handleGenerateNewShortID);
module.exports=router;