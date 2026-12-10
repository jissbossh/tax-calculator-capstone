const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.static(path.join(__dirname, 'public')));

// Lógica de cálculo de impuestos (exportada para pruebas)
function calculateTax(income, rate) {
    if (typeof income !== 'number' || typeof rate !== 'number' || income < 0 || rate < 0) {
        return 0;
    }
    return income * (rate / 100);
}

app.get('/api/tax', (req, res) => {
    const income = parseFloat(req.query.income);
    const rate = parseFloat(req.query.rate);
    const tax = calculateTax(income, rate);
    res.json({ income, rate, tax });
});

if (require.main === module) {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = { app, calculateTax };