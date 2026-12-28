import express from "express"
import cors from "cors"
import Connect from "./dataBaseConnection.js";
import env from "dotenv"
import Router from "./routes/register_route.js";
const app  = express();
// cors : crose origin resourse sharing isse frontend ka server and backend ka server connect ho payga 
app.use(cors())
app.use(express.json());// isse json parse hota hai req body me 
env.configDotenv();
// npm i kerdan taki dependecy install ho sake okey bhay.
// isko start kerne ke liye node install hona chahiye 
// terminal pe : node server.js . ye likhe dena start ho jayga okey 
// browser pe http://locahost:3000 pe jake dekhega "/" is end point pe to ye likha dikhega ye. route hai
// hame log 3 rout banainge abhi /login , /register and / (ye  "/" home route hota hai okey)
app.use(Router);
app.get("/",(req,res)=>{
    res.send(
        "Hello there Jenish !"
    )
})

     // ye ek server banata hai okey. ye port 3000 pe  run hoga locally : http://localhost:3000  
     // iske bare me sikhne ke liye docs padh lena : https://expressjs.com/en/5x/starter/installing/
     // pahle iske bare me padh lena fir mongoDB ka batata hu me okey.
     // me bhul gya hu bahot dino se likha nahi to mujhe bhi revise marna padega 😭
const PORT = 3000;
const DB_URL = process.env.MONGODB_CONNECT_STRING||"";
Connect(DB_URL);
app.listen(PORT,()=>{
console.log("Server running on port : ",PORT)
})
