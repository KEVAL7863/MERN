const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const dboperations = require('./queries/dboprations');
const port = 3000;
const cors = require('cors');
app.use(cors());


app.use(bodyParser.json());
app.use(
    bodyParser.urlencoded({
        extended: true,
    })
);

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/users', dboperations.getusers);
app.post('/users', dboperations.saveuser);
app.put('/users/:id', dboperations.updateuser);
app.delete('/users/:id', dboperations.deleteuser);

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});