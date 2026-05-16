import express from 'express';
import cors from 'cors';
import chatRoute from './routes/chat.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

app.use('/api/chat', chatRoute);

app.get('/', (req, res) => {
  res.json({ status: 'Layout Agent server is running' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});