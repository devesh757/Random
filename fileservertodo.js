const express = require("express");
const app = express();

app.use(express.json());

let todos = [];

app.get("/todos",function(req,res){
    res.json({todos})
})

app.get("/todos/:id",function(req,res){
    const todo = req.params.id;
    if(!todo){
        return res.status(404).send("file not found")
    }else{
        return res.json({todo})
    }
});

app.post("/todos",function(req,res){
    const newtodo = {
        id: Math.floor(Math.random() * 100000),
    title: req.body.title,
    description: req.body.description
    };
    todos.push(newtodo);
    res.status(201).json(newtodo);
});

app.put("/todos/:id",function(req,res){
   const todoindex = todos.findindex(t => t.id,parseInt(req.params.id));
   if(todoindex === -1){
    return res.status(404).send();
   }else{
    todos[todoindex].title = req.body.title;
    todos[todoindex].description = req.body.description;
    res.json(todos[todoindex]);
   }
});
app.delete("/todos/:id",function(req,res){
    const todoindex = todos.findindex(t=>t.id,parseInt(req.params.id));
    if(todoindex === -1){
        return res.status(404).send();
    }else{
        todos.splice(todoindex,1);
        res.status(200).send();
    }
});

app.use((req,res,next)=>{
  res.status(404).send();
});
app.listen(3000);