const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Serve static files (optional, if you want to run index.html from here)
app.use(express.static(__dirname));

// Form submission endpoint
app.post('/submit-form', (req, res) => {
    console.log('--- New Form Submission Received ---');
    console.log('Timestamp:', new Date().toLocaleString());
    console.log('Data:', req.body);
    console.log('------------------------------------');

    // Return a success response
    res.status(200).json({
        status: 'success',
        message: 'Form data received successfully!',
        receivedData: req.body
    });
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
    console.log(`Submit your form to http://localhost:${PORT}/submit-form`);
});
