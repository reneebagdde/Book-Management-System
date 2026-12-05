
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const service = require('./service.js');

// Allow React frontend to access Express backend
app.use(cors({
    origin: 'http://localhost:5173'
}));

app.use(bodyParser.json());

app.use(bodyParser.urlencoded({
    extended: true
}));

app.get('/', function(req, res) {
    res.send("Welcome to Book Management API");
});

service.attachService(app);

app.listen(3333, function() {
    console.log("Server running at http://localhost:3333");
});
