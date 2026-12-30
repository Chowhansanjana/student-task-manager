
const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// HOME ROUTE
app.get('/', (req, res) => {
    res.send('Student Task Manager Backend is Running!');
});

// POST API - ADD TASK
app.post('/tasks', (req, res) => {

    console.log('Received Data:', req.body);

    if (!req.body) {
        return res.status(400).json({
            message: 'Please send JSON data'
        });
    }

    const { title, description } = req.body;

    if (!title) {
        return res.status(400).json({
            message: 'Task title is required'
        });
    }

    const sql = 'INSERT INTO tasks (title, description) VALUES (?, ?)';

    db.query(sql, [title, description || null], (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).json({
                message: 'Error adding task'
            });
        }

        res.status(201).json({
            message: 'Task Added Successfully!',
            taskId: result.insertId
        });
    });
});

// GET API - DISPLAY ALL TASKS
app.get('/tasks', (req, res) => {

    const sql = 'SELECT * FROM tasks';

    db.query(sql, (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).json({
                message: 'Error fetching tasks'
            });
        }

        res.json(result);
    });
});

// PUT API - UPDATE TASK
app.put('/tasks/:id', (req, res) => {

    const { title, description, status } = req.body;
    const { id } = req.params;

    const sql = `
        UPDATE tasks
        SET title = ?, description = ?, status = ?
        WHERE id = ?
    `;

    db.query(sql, [title, description, status, id], (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).json({
                message: 'Error updating task'
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.json({
            message: 'Task Updated Successfully!'
        });
    });
});

// DELETE API - DELETE TASK
app.delete('/tasks/:id', (req, res) => {

    const { id } = req.params;

    const sql = 'DELETE FROM tasks WHERE id = ?';

    db.query(sql, [id], (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).json({
                message: 'Error deleting task'
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.json({
            message: 'Task Deleted Successfully!'
        });
    });
});

// START SERVER
app.listen(3000, () => {
    console.log('Server running on port 3000');
});
