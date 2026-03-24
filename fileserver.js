 const express = require("express");
 const fs = require("fs");
 const path = require("path");
 const app = express();
 
 app.get("/files",function(req,res){
    fs.readdir(path.join(__dirname,'./files/'),(err,files) =>{
        if(err){
            return res.status(500).json({error:"file are not retrive"})
        }
        res.send(files)
    });
 });
 
 app.get("/files/:filename",function(req,res){
    const filepath = path.join(__dirname,'./files',req.params.filename);

    fs.readFile(filepath,'utf-8',function(err,data){
        if(err){
            return res.status(404).send("file not found")
        }
        res.send(data)
    });
 });

//  app.all("*",function(req,res){
//     res.status(404).send("route are not found")
//  })
 app.listen(3000);