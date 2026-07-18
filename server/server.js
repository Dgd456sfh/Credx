const express = require("express");

const cors = require("cors");

const path = require("path");

require("dotenv").config();


const connectDB = require("./config/db");


const app = express();



app.use(cors());

app.use(express.json());



// Frontend connection

app.use(
express.static(
path.join(__dirname,"../client")
)
);



// Database

connectDB();



// APIs


app.use(
"/api/auth",
require("./routes/auth")
);



app.use(
"/api/profile",
require("./routes/profile")
);




app.use(
"/api/jobs",
require("./routes/jobs")
);




// Frontend

app.get("/",(req,res)=>{

res.sendFile(

path.join(
__dirname,
"../client/index.html"
)

);

});





app.listen(

process.env.PORT || 5000,

()=>{


console.log(

`🚀 Server running on http://localhost:${process.env.PORT || 5000}`

);


}

);