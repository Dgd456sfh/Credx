const express = require("express");

const router = express.Router();

const Job = require("../models/Job");
const Profile = require("../models/Profile");




// GET MATCHED JOBS

router.get("/match/:id", async(req,res)=>{


try{


const profile = await Profile.findById(req.params.id);



if(!profile){


return res.json({

success:false,

message:"Profile not found"

});


}





const jobs = await Job.find();



let matches = jobs.map(job=>{


let score = 0;

let reasons=[];





// ----------------------
// SKILL MATCH (50%)
// ----------------------


let userSkills =
profile.skills.map(
s=>s.toLowerCase()
);



let jobSkills =
job.skills.map(
s=>s.toLowerCase()
);



let matchedSkills =
userSkills.filter(skill=>

jobSkills.includes(skill)

);



let skillScore =
(
matchedSkills.length /
jobSkills.length
)
*50;



score += skillScore;



if(matchedSkills.length>0){


reasons.push(

`${matchedSkills.join(", ")} skills matched`

);


}





// ----------------------
// GPA MATCH (25%)
// ----------------------


if(profile.gpa >= job.minGpa){


score +=25;


reasons.push(

"GPA requirement satisfied"

);


}

else{


score +=10;


reasons.push(

"Improve GPA for higher eligibility"

);


}





// ----------------------
// ROLE MATCH (15%)
// ----------------------


if(

profile.role.toLowerCase()
.includes(

job.role.toLowerCase()

)

){


score +=15;


reasons.push(

"Preferred role matched"

);


}





// ----------------------
// MODE MATCH (10%)
// ----------------------


if(

profile.mode === job.mode

){


score +=10;


reasons.push(

"Work mode matched"

);


}




return{


job,


score:Math.round(score),


reasons


};



});





// Highest match first

matches.sort(

(a,b)=>b.score-a.score

);






res.json({

success:true,

matches

});





}

catch(error){


res.status(500).json({

success:false,

message:error.message

});


}



});






module.exports=router;