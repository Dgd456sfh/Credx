require("dotenv").config();

const connectDB=require("./config/db");

const Job=require("./models/Job");


const jobs=[

{
company:"Microsoft",
title:"Software Developer Intern",
role:"Software Developer",

skills:[
"React",
"JavaScript",
"Node"
],

minGPA:7.5,

location:"Remote",

mode:"Hybrid"

},


{
company:"Amazon",
title:"Backend Developer Intern",

role:"Backend Developer",

skills:[
"Node",
"MongoDB",
"Express"
],

minGPA:7,

location:"Hyderabad",

mode:"Onsite"

},


{
company:"Google",

title:"Frontend Developer Intern",

role:"Frontend Developer",

skills:[
"React",
"HTML",
"CSS"
],

minGPA:8,

location:"Bangalore",

mode:"Hybrid"

}


];


async function seed(){


await connectDB();


await Job.deleteMany();


await Job.insertMany(jobs);


console.log("Jobs Added");


process.exit();


}


seed();