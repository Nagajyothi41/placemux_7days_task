const User = require("../models/User");
const Profile = require("../models/Profile");
const Score = require("../models/Score");

exports.getDashboard =
async(req,res)=>{

try{

const users =
await User.countDocuments();

const profiles =
await Profile.countDocuments();

const scores =
await Score.countDocuments();

res.json({

users,

profiles,

scores

});

}catch(err){

res.status(500).json({
message:err.message
});

}

};