const mongoose=require('mongoose');
async function connectMongoDB(url){
    return mongoose.connect(url).then(console.log("Connected"));
}
module.exports={
    connectMongoDB,
};