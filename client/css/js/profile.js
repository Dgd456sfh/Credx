document
.getElementById("profileForm")
.addEventListener("submit",async(e)=>{


e.preventDefault();



const data={


name:
document.getElementById("name").value,


college:
document.getElementById("college").value,


gpa:
Number(document.getElementById("gpa").value),


skills:
document.getElementById("skills")
.value
.split(",")
.map(skill=>skill.trim()),


role:
document.getElementById("role").value,


mode:
document.getElementById("mode").value,


sponsor:
document.getElementById("sponsor").value



};




const response = await fetch(

"http://localhost:5000/api/profile/create",

{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify(data)

}

);




const result = await response.json();



console.log(result);



if(result.success){



localStorage.setItem(

"profileId",

result.profile._id

);



alert("Profile Saved");



window.location.href="dashboard.html";



}

else{


alert(result.message);


}



});