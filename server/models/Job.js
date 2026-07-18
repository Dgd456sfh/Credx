const mongoose=require("mongoose");


const jobSchema=new mongoose.Schema({


title:String,


company:String,


role:String,


skills:[String],


location:String,


mode:String,


minGpa:Number



});



module.exports=
mongoose.model(
"Job",
jobSchema
);