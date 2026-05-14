const express = require('express');
const app = express();
const PORT = 3000;
const db = require('./config/db');
const pageRouter = require('./routes/pageRouter');
const dbRouter = require('./routes/dbRouter');

app.use(express.urlencoded({extended: true}));
app.use(express.json());
app.use(express.static("public"));

app.use('/', pageRouter);
app.use('/db', dbRouter);


app.listen(PORT, ()=>{
    console.log(`SERVER ON! http://localhost:${PORT}`);    
});
