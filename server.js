const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/calculate-bmi', (req, res) => {
    const weight = Number(req.body.weight);
    const height = Number(req.body.height);

    if (!Number.isFinite(weight) ||
        !Number.isFinite(height) ||
        weight <= 0 || height <= 0) {
        return res.status(400).send(`
            <h2>Invalid input</h2>
            <p>Please enter positive numbers.</p>
            <a href="/">Go back</a>
        `);
    }

    const bmi = weight / (height ** 2);

    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta name="viewport"
                  content="width=device-width, initial-scale=1">
            <title>BMI Result</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <div class="container">
                <h1>BMI Result</h1>
                <div class="result">
                    BMI: ${bmi.toFixed(2)}
                </div>
                <p>BMI is a screening measurement,
                   not a medical diagnosis.</p>
                <a href="/">Calculate again</a>
            </div>
        </body>
        </html>
    `);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});