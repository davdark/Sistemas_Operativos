import express from 'express';
import killerRoutes from './routes/killerRoutes';

const app = express();
const PORT = 3000;

app.use(express.json());

// Routes
app.use('/api/v1/killers', killerRoutes);

app.listen(PORT, () => {
  console.log(`Backend API listening on http://localhost:${PORT}`);
});
