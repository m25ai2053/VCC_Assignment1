const express = require('express');
const axios = require('axios');
const app = express();

app.get('/', async (req, res) => {
  try {
    const response = await axios.get('http://vm2-backend:3000/api/hello');
    res.send(`Gateway Response: ${response.data.message}`);
  } catch (err) {
    res.status(500).send('Backend not reachable');
  }
});

app.listen(8080, '0.0.0.0', () => {
  console.log('Gateway running on port 8080');
});