const Profile =
require("../models/Profile");


// CREATE PROFILE

const createProfile =
async(req,res)=>{

try{

const profile =
await Profile.create(req.body);

res.status(201).json(profile);

}catch(error){

res.status(500).json({
message:error.message
});

}

};


// GET PROFILE

const getProfile =
async(req,res)=>{

try{

const profiles =
await Profile.find();

res.json(profiles);

}catch(error){

res.status(500).json({
message:error.message
});

}

};

module.exports={
createProfile,
getProfile
};