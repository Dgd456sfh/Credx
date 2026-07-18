const loginForm = document.getElementById("loginForm");


if(loginForm){


loginForm.addEventListener("submit", async(e)=>{


e.preventDefault();



const email =
document.getElementById("email").value;



const password =
document.getElementById("password").value;




try{


const response = await fetch(

"http://localhost:5000/api/auth/login",

{

method:"POST",

headers:{

"Content-Type":"application/json"

},


body:JSON.stringify({

email,
password

})


}

);




const data = await response.json();




if(data.success){



// save login information

localStorage.setItem(
"token",
data.token
);



// IMPORTANT REDIRECT

window.location.href =
"profile.html";



}

else{


alert(data.message);


}



}

catch(error){


console.log(error);


alert("Server not connected");


}



});


}