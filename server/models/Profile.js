const mongoose = require("mongoose");


const profileSchema = new mongoose.Schema({

name:{
type:String,
required:true
},


college:String,


gpa:Number,


skills:[String],


role:String,


mode:String,


sponsor:String


});


module.exports = mongoose.model(
"Profile",
profileSchema
);