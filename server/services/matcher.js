function matcher(profile,job){


let score=0;

let reasons=[];



// skill matching

let matched =
job.skills.filter(skill=>

profile.skills.includes(skill)

);



score += 
(matched.length/job.skills.length)*70;



matched.forEach(skill=>{

reasons.push(
skill+" matched"
);

});



// GPA

if(profile.gpa >= job.minGPA){

score+=20;

reasons.push(
"GPA requirement satisfied"
);

}



// Role

if(profile.role===job.role){

score+=10;

reasons.push(
"Role preference matched"
);

}



return{

score:Math.round(score),

reasons

};


}



module.exports=matcher;