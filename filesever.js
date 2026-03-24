const express = require("express");
const fs = require('fs');
const app = express();

app.get("/Files",function(req,res){
     fs.readFile('Files' , "utf-8",function(err,data){
        if(err){
           return res.status(500).json({error: "file not retrive" })
        }
            res.json(Files);
     });
    });
app.get("/Files/:filename",function(req,res){
    const name = req.params.filename;
    console.log(name);
    fs.readFile(name,"utf-8",function(err,data){
        if(err){
           return res.status(404).send("file  is not found")
        }
            res.send(data);
        })
    });
app.listen(3000);