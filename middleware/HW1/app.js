//tarek bdrea
//mohamad zubidat
//Majd Yassin

const express = require('express');
const FS = require('fs');
const { index } = require('mathjs');
const app = express();
const port = 3000;

const html = FS.readFileSync('./index.html','utf-8');
const html2 = FS.readFileSync('./index2.html','utf-8');
// Middleware for processing JSON request bodies
app.use(express.json());

app.get('/users', (req, res) => {
  res.status(200).send(html);
});
app.get('/about', (req, res) => {
  res.status(200).send(html2);
});

// Start the server
app.listen(port, () => {
  console.log(`The application is running on port ${port}`);
});
