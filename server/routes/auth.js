const router=require("express").Router();

const User=require("../models/User");

const bcrypt=require("bcrypt");

const jwt=require("jsonwebtoken");



router.post("/register",async(req,res)=>{


try{


const {
fullName,
email,
password
}=req.body;



const exist=await User.findOne({email});


if(exist){

return res.json({

success:false,
message:"User already exists"

});

}



const hash=
await bcrypt.hash(password,10);



const user=
await User.create({

fullName,
email,
password:hash

});



res.json({

success:true,
message:"Registered successfully",
user

});



}

catch(err){

res.status(500).json({

success:false,
message:err.message

});

}


});





router.post("/login",async(req,res)=>{


try{


const {
email,
password
}=req.body;



const user=
await User.findOne({email});


if(!user){

return res.json({

success:false,
message:"Invalid user"

});

}



const check=
await bcrypt.compare(
password,
user.password
);



if(!check){

return res.json({

success:false,
message:"Wrong password"

});

}



const token=
jwt.sign(
{id:user._id},
process.env.JWT_SECRET
);



res.json({

success:true,

token,

user:{
id:user._id,
fullName:user.fullName,
email:user.email
}

});



}

catch(err){

res.status(500).json({

success:false,
message:err.message

});

}


});



module.exports=router;