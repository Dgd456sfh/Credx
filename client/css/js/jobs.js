fetch("http://localhost:5000/api/jobs")

.then(res=>res.json())

.then(data=>{


let box=document.getElementById("jobs");


data.jobs.forEach(job=>{


box.innerHTML+=`

<div class="box">

<h2>${job.title}</h2>

<h3>${job.company}</h3>

<p>${job.location}</p>

<p>
Skills:
${job.skills.join(",")}
</p>


</div>


`;


});


});