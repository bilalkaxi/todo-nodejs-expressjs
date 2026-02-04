const express = require('express');
const app = express();
const PORT = 3000;
app.use(express.json());

let todos = [
    {id : 1, task: "Learn nodejs", completed : false},
    {id : 2, task: "Learn expressjs", completed : false}
]

// root route

app.get('/',(req,res)=>{
    res.json({
        message: 'Welcome to TODO api',
        endpoints: {
            getAll: 'GET /api/todos',
            getOne: "GET /api/todos/:id",
            create:"POST /api/todos",
            update: "PUT /api/todos/:id",
            delete: 'Delete /api/todos/:id'
        }
    });
});
//get all apis
app.get('/api/todos',(req,res)=>{
    res.json(todos);
})
//get single by id
app.get('/api/todos/:id',(req,res)=>{
    const id = parseInt(req.params.id);
    const todo = todos.find(t => t.id === id);
    if(!todo){
        return res.status(404).json({ message :" Error "});
    }
    res.json(todo)
})
// create new todo
app.post('/api/todos',(req,res)=> {
    if(!req.body.task){
        return res.status(400).json({ error: "Not task assigned !"});
    }
    const newTodo = {
        id: todos.length + 1,
        task: req.body.task,
        completed: req.body.completed || false
    };

    todos.push(newTodo);
    res.status(201).json(newTodo)
})
//update todos
app.put("/api/todos/:id",(req,res)=>{
    const id = parseInt(req.body.id);
    const todoIndex = todos.findIndex(t => t.id === id);
    if( todoIndex === -1){
        return res.status(404).json({error: "Not found"});
    }
    todos[todoIndex] = {
        ...todos[todoIndex],
        ...req.body
    };
    res.json(todos[todoIndex])
})
//delete a todo
app.delete('/api/todos/:id',(req,res)=>{
    const id = parseInt(req.params.id);
    const todoIndex = todos.findIndex(t => t.id === id);
    if (todoIndex === -1){
        return res.status(400).json({message: "Error cannot found a todo"});
    }
    const deletedTodo = todos.splice(todoIndex,1);
    res.json({message: "todo deleted successfully !", todo : deletedTodo[0]})
})
//handle 404
app.use((req,res)=>{
    res.status(404).json({message : "Error 404"})
})
// listening port
app.listen(PORT,()=>{
    console.log("Server listening on 3000")
})