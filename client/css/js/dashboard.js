let allJobs=[];


const profileId =
localStorage.getItem("profileId");



// LOGOUT

document
.getElementById("logoutBtn")
.addEventListener("click",()=>{


localStorage.removeItem("token");

localStorage.removeItem("profileId");


window.location.href="login.html";


});





async function loadDashboard(){



if(!profileId){


window.location.href="profile.html";

return;


}



let response =
await fetch(

`http://localhost:5000/api/jobs/match/${profileId}`

);



let data =
await response.json();




if(!data.success){


alert("Unable to load matches");

return;

}



allJobs=data.matches;



showProfile(data.profile);


displayJobs(allJobs);



}





function showProfile(profile){



document.getElementById("welcome")
.innerHTML=

`Welcome, ${profile.name} 👋`;





document.getElementById("profileInfo")
.innerHTML=


`

<div class="info">

<b>GPA</b>

${profile.gpa}

</div>



<div class="info">

<b>Skills</b>

${profile.skills.join(", ")}

</div>



<div class="info">

<b>Preferred Role</b>

${profile.role}

</div>


<div class="info">

<b>Work Mode</b>

${profile.mode}

</div>


`;



}







function displayJobs(jobs){



let container =
document.getElementById("jobsContainer");



container.innerHTML="";



jobs.forEach(item=>{


let suggestion;



if(item.score>=85){

suggestion=
"Excellent match! Your current skills strongly fit this role 🚀";

}

else if(item.score>=60){

suggestion=
"Good match. Add missing skills to improve your chances.";

}

else{

suggestion=
"Learn more skills related to this role.";

}







container.innerHTML +=`



<div class="job-card">


<div class="match">

${item.score}%

</div>



<h2>

${item.job.title}

</h2>



<h3>

${item.job.company}

</h3>




<p>
📍 ${item.job.location}
</p>


<p>
⚡ ${item.job.mode}
</p>





<div class="reason">


<h4>
Why this matches you
</h4>


✓ ${item.reasons.join("<br>✓ ")}


</div>






<div class="suggestion">


<h4>
Profile Suggestion
</h4>


${suggestion}


</div>






<button onclick="applyJob('${item.job.title}')">

APPLY NOW

</button>



</div>



`;



});



}








function filterJobs(type){



if(type==="all"){


displayJobs(allJobs);

return;


}




let filtered =
allJobs.filter(item=>

item.job.mode===type

);



displayJobs(filtered);



}






function sortHigh(){



let sorted=[...allJobs];


sorted.sort(
(a,b)=>b.score-a.score
);



displayJobs(sorted);


}







function applyJob(role){


alert(

"Application started for "+role

);


}






loadDashboard();