const mongoose=require('mongoose');
module.exports=mongoose.model('Session', new mongoose.Schema({},{timestamps:true}));
