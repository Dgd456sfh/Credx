const express = require("express");
const router = express.Router();

const Profile = require("../models/Profile");


// CREATE PROFILE

router.post("/create", async (req,res)=>{

try{

const profile = new Profile({

name:req.body.name,

college:req.body.college,

gpa:req.body.gpa,

skills:req.body.skills,

role:req.body.role,

mode:req.body.mode,

sponsor:req.body.sponsor

});


await profile.save();


res.json({

success:true,

message:"Profile created successfully",

profile

});


}

catch(error){

res.status(500).json({

success:false,

message:error.message

});

}


});




module.exports = router;