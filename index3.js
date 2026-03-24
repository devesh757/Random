const express = require("express");
const app = express();

function middlewares(req,res,next){
    console.log(" request method :"+ req.method);
    console.log(req.hostname);
    console.log(req.host);
    console.log(req.url);
    console.log(new Date());

    next ();
}
app.use(middlewares);

app.get("/sum/:a/:b",function(req,res){
    const a = parseInt(req.params.a);
    const b = parseInt(req.params.b);

    res.json({
        ans :a+b
    });
});
app.listen(3000);