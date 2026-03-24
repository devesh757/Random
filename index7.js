const express = require("express");
const app = express();
 

let numberofRequestForUser = {};
setInterval(() => {
    numberofRequestForUser = {};
},1000)

app.use(function(req,res,next){
let userId = req.headers["user-id"];
    if(numberofRequestForUser[userId]){
        numberofRequestForUser[userId] += 1;
        if(numberofRequestForUser[userId]>5){
            res.status(404).send("no entry")
        }else {
            next ();
        }
    }else{
        numberofRequestForUser[userId] = 1;
        next ();
    }
})



app.get("/",function(req,res){
    res.status(200).json({name:"john"});
});

app.post("/user",function(req,res){
    res.status(200).json({msg:"Created dummy user"});  
})

app.listen(3000,() => console.log("the request is ended here"));