// const sessionIdtoUsermap=new Map();
// function setUser(id,user){
//     sessionIdtoUsermap.set(id,user);
// }
// function getUser(id,user){
//     return sessionIdtoUsermap.get(id);
// }

// ---  State less (token-based) authentication
const jwt=require("jsonwebtoken");
const secret="yogesh@dev"
function setUser(user){
    return jwt.sign({
        _id:user._id,
        email:user.email
    },secret);
}
function getUser(token){
    if(!token)return null;
    return jwt.verify(token,secret);
}
module.exports={
    setUser,
    getUser
};