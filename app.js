const express = require('express');

const app =  express();
const port = 8080;

const tasks = {
    1: {
        title: 'task title',
        id: 1,
        completed: false
    }
};

app.get('/', (req, res) => {
    res.send('hello')
})

app.get('/tasks', (req, res) => {
    const tasksList = Object.values(tasks);
    res.send(tasksList)
})

app.post('/tasks', (req, res) => {
    const task = req.body;
    if (task.id) {
        tasks[id] = task;
    }
    res.send(task)
})

app.patch('/tasks/:id', (req, res) => {
    const task = req.body;
    const {id} = req.params;
    if (task.id) {
        tasks[id] = {...task, complete: !tasks[id]?.completed };
    }
    res.send(task)
})

app.listen(port, () => {
    console.log('live')
})