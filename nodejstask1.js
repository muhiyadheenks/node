
const express = require('express')
const app = express()

app.use(express.json())
let currentId = 1;
let users = [];

app.post('/users', (req, res) => {
    const { name, email, username } = req.body
    if (!name || !email || !username) {
        return res.status(400).json({ message: "all field are required" })
    }
    const newUser = {
        id: currentId++,
        name,
        email,
        username
    }
    users.push(newUser)
    res.status(201).json({
        message: "user created successfully",
        users: newUser
    })
})

app.get('/users', (req, res) => {
    res.json(users)
})

app.put('/users/:id', (req, res) => {
    const id = parseInt(req.params.id)
    const { name, email, username } = req.body;
    const user = users.find(u => u.id === id)
    if (!user) {
        return res.status(404).json("user not found")
    }
    user.name = name || user.name
    user.email = email || user.email
    user.username = username || user.username
    res.json({
        message: "user updated",
        user
    })
})

app.delete('/users/:id', (req, res) => {
    const id = parseInt(req.params.id)
    const index = users.findIndex(u => u.id === id)
    if (index === -1) {
        return res.status(404).json("user not found")

    }
    const deletedUser = users.splice(index, 1)
    res.json({
        message: "User deleted successfully",
        user: deletedUser[0]
    })
})

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');

})