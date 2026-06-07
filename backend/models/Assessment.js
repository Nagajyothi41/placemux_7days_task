const mongoose=require('mongoose');
module.exports=mongoose.model('Assessment', new mongoose.Schema({},{timestamps:true}));
