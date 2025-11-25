const express = require('express');
const app = express();
const cors = require('cors');
const dl = require('./router/details'); 
const db = require('./config/db');
db();
app.use(express.static('media'));
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(express.json());


app.use('/', dl); 

const port = 4000;
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
