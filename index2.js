const express = require("express");
const app = express();
  
 let requestcount = 0;

function middlewareslogger(req, res ,next){
    requestcount = requestcount + 1;
    console.log("number of request"+ requestcount);
    if(a=5) {
    res.json ({
        message : "the request are ended here ",
    });

} else {
    next()
}

}
 function realsumhandler(){
    console.log("control reached the real handler ")
    const a = parseInt(req.params.a);
    const b = parseInt(req.query.b);
    console.log(req.name);
 }

app.get("/sum" ,middlewareslogger,realsumhandler);
   

app.listen(3000);