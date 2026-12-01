

const express = require('express');
const app = express();
app.use(express.json());

app.get('/', (req, res) => {
res.send('TASKA Server is running');
});

app.get('/api/health', (req, res) => {
res.json({ status: 'ok', app: 'TASKA' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Server on ' + PORT));
