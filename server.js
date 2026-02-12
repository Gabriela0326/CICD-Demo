const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.post('/api/jobs/health-check', (req, res) => {
  res.json({ status: 'UP', timestamp: new Date() });
});

app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

app.listen(PORT, () => console.log(`Server running on ${PORT}`));