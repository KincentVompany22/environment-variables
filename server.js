require('dotenv').config(); // configuring our "dotenv" - popular Node module that loads environment variables from a .env file

/* ---- DOTENV ----*/
// Inside the .env, define your variables as KEY=value pairs. 
// By convention, environment variable keys are written in all caps, with underscores separating multiple words. 
// This helps to differentiate them from other variables.
    // .env files are not JavaScript files. They are a set of KEY=value pairs where every value is treated as a string. 
    // Do not use quotes around the values. Do not use let or const when defining the keys. You will never add any spaces in these files.


const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.send('The server is running');
});



app.listen(3000, () => {
  console.log('Listening on port 3000');
  console.log(`Your secret is ${process.env.SECRET_PASSWORD}`); // logs the secret listed in the .env file
});
