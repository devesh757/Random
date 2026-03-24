const express = require("express");
const app = express();

var Users =[{
    name : "john",
    kidneys : [{
        healthy : false
    }]
}];

app.use(express.json());

app.get("/",function(req,res){
    const johnkidneys = Users[0].kidneys;
    const  numberofkidneys =  johnkidneys.length;
    let numberofHealthykidneys = 0;
    for(let i = 0;i<johnkidneys.length;i++){
        if(johnkidneys[i].healthy){
            numberofHealthykidneys += 1;
        }
    }
    const numberofunHealthykidneys = numberofkidneys - numberofHealthykidneys;
        res.json({
        numberofkidneys,
        numberofHealthykidneys,
        numberofunHealthykidneys
    })
})

app.post("/",function(req,res){
    const isHealthy = req.body.isHealthy;
    Users[0].kidneys.push({
        healthy : isHealthy
    }) 
    res.json({
        msg : " Done !"
    })
})

app.put("/",function(req,res){
    for(let i = 0;i<Users[0].kidneys.length;i++){
        Users[0].kidneys[i].healthy = true;
    }
 res.json({ });
})

app.delete("/",function(req,res){
    if(isatleastoneunHealthykidney()){
        const newKidneys = [];
   for(let i = 0;i<Users[0].kidneys[i].length;i++){
    if(Users[0].kidneys.healthy){
        newKidneys.push({
            healthy : true
        })
    }
   }
   Users[0].kidneys = newKidneys;
   res.json({msg:"done!"})
} else {
    res.status(411).json({
        msg:"there are not any unhealthy kidney present"
    });
}
})

function isatleastoneunHealthykidney(){
    let atleastoneunHealthykidney = false;
    for(let i = 0;i<Users[0].kidneys[i].length;i++){
        if(Users[0].kidneys[i].healthy){
            atleastoneunHealthykidney = true;
        }
    }
    return atleastoneunHealthykidney
}
app.listen(3000);