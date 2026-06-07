const Score =
require("../models/Score");

exports.getResult =
async (req,res)=>{

try{

const result =
await Score.findOne({
userId:req.params.userId
});

res.json(result);

}catch(error){

res.status(500).json({
message:error.message
});

}

};