const express = require('express');
const path = require('node:path');
const bmiRoutes = require('./routes/bmiRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.use(express.static(path.join(__dirname, 'public')));

app.use('/', bmiRoutes);

app.use((req, res) => {
    res.status(404).json({error: 'Route not found'});
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`)
})