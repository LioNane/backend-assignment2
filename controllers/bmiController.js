const fs = require('node:fs/promises');
const path = require('node:path');
const {calculateBMI} = require('../models/bmiModel');

async function getHomePage(req, res) {
    try {
        const filePath = path.join(__dirname, '..', 'views', 'index.html');
        const html = await fs.readFile(filePath, 'utf-8');
        res.status(200).send(html);
    } catch(err) {
        console.error('Failed to read index.html: ', err);
        res.status(500).send('Internal server error');
    }
}

function postCalculateBMI(req, res) {
    const {weight, height} = req.body || {};

    const result = calculateBMI(weight, height);

    if (result.error){
        return res.status(400).json({error: result.error});
    }

    res.status(200).json(result);
}

module.exports = {getHomePage, postCalculateBMI};