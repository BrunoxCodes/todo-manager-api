import express from "express";

const app = express();

app.use(express.json());

const PORT = 3000;

const tasks = [
    {id: 1, title: "Learn Node.js", status: "Completed"},
    {id: 2, title: "Learn Express.js", status: "Pending"},
    {id: 3, title: "Build a REST Api", status: "In progress"}
];

//Get all items

app.get("/tasks",(req,res) => {
    res.status(200).json(tasks);
})

// Get specific item

app.get("/tasks/:id",(req,res) => {
    const id = Number(req.params.id);

    const task = tasks.find(i => i.id === id);
    if(!task){
        res.status(404).send("Task not found");
    }

    res.json(task);
})

// add task

app.post("/tasks",(req,res) => {
    const newTask = {
        id: tasks.length > 0 ? Math.max(...tasks.map(i => i.id)) + 1 : 1,
        title: req.body.title,
        status: req.body.status,
    }

    tasks.push(newTask);

    res.send(201).json({
        message: "Task Created",
        task: newTask
    });
})

// Partial updating an item

app.patch("/tasks/:id",(req,res) => {
    const id = Number(req.params.id);

    const task = tasks.find(i => i.id === id);
    if(!task){
        res.status(404).send("Task not found");
    }
    Object.assign(task, req.body);

    res.json({
        message: "Task updated",
        task: task
    });
})

// Updating the whole item

app.put("/tasks/:id",(req,res) => {
    const id = Number(req.params.id);

    const taskIndex = tasks.findIndex(i => i.id === id);
    if(taskIndex === -1){
        return res.status(404).json({message: "Task not found"});
    }

    const updatedTask = {
        id: id,
        title: req.body.title,
        status: req.body.status
    };

    tasks[taskIndex] = updatedTask;

    res.status(200).json({
        message: "Task updated",
        task: updatedTask
    });
})

// Deleting an item

app.delete("/tasks/:id",(req,res) => {
    const id = Number(req.params.id);

    const taskIndex = tasks.findIndex(i => i.id === id);
    if(taskIndex === -1){
        return res.status(404).json({message: "Task not found"});
    }

    const deletedItem = tasks.splice(taskIndex,1);

    res.status(200).json({
        message: "Task deleted successfully",
        task: deletedItem[0]
    })

})

app.listen(PORT,() => {
    console.log("App is running");
})