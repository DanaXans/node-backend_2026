const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Сервер працює.Перейдіть на /users, щоб побачити список користувачів');
});

let users = [
    {id: 1, name: 'Alex', age: 25},
    {id: 2, name: 'Marta', age: 19},
    {id: 3, name: 'Kokos', age: 35}
];

app.get('/users', (req, res) => {
    res.json(users);
});

app.get('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const user = users.find(u => u.id === userId);
    if (!user) {
        return res.status(404).json({error: 'Користувача не знайдено'});
    }
    res.json(user);
});

app.post('/users', (req, res) => {
    const {name, age} = req.body;
    if (!name || name.trim().length <= 3) {
        return res.status(400).json({error: "Ім'я повинно бути більше за 3 символи"});
    }
    if (age === undefined || age < 0) {
        return res.status(400).json({error: 'Вік повинен бути не менше нуля!'});
    }

    const newUser = {
        id: users.length > 0 ? users[users.length - 1].id + 1 : 1,
        name: name.trim(),
        age: Number(age)
    };
    users.push(newUser);
    res.status(201).json(newUser);
});

app.put('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const user = users.find(u => u.id === userId);
    if (!user) {
        return res.status(404).json({error: 'Користувача не знайдено'});
    }
    const {name, age} = req.body;
    if (!name || name.trim().length <= 3) {
        return res.status(400).json({error: "Ім'я повинно бути більше за 3 символи!"});
    }
    if (age === undefined || age < 0) {
        return res.status(400).json({error: 'Вік повинен бути не менше нуля'});
    }
    user.name = name.trim();
    user.age = Number(age);
    res.json(user);
});

app.delete('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex === -1) {
        return res.status(404).json({error: 'Користувача не знайдено'});
    }
    users.splice(userIndex, 1);
    res.json({message: 'Користувача успішно видалено'});
});
app.listen(PORT, () => {
    console.log(`Сервер запущен на http://localhost:${PORT}`);
});