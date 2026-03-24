const express = require("express");
const app =  express();
 
 let requestcount = 0;

function middlewarelogger(req,res,next){
    requestcount = requestcount + 1;
    console.log("number of request: " + requestcount);
    if(requestcount > 5){
        res.json({
            msg:"reques/t are ended here"
        })
    }else {
          next()
    }
}

app.use(middlewarelogger);

app.get("/sum/:a/:b",function(req,res){
    console.log("control reached to the real handler ");
    const a = parseInt(req.params.a);
    const b = parseInt(req.params.b);

    res.json({
        ans : a + b
    })
});
app.listen(3000);