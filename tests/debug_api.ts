import express from 'express';
import { KillerController } from '../src/infrastructure/http/controllers/KillerController';
import { InMemoryKillerRepository } from '../src/infrastructure/repositories/InMemoryKillerRepository';

const app = express();
const repo = new InMemoryKillerRepository();
const controller = new KillerController(repo);

app.get('/api/v1/killers', (req, res) => controller.getRoster(req, res));

app.listen(3001, async () => {
  console.log('Test server listening on 3001');
  try {
    const res = await fetch('http://localhost:3001/api/v1/killers?locale=en');
    console.log('Status:', res.status);
    const data = await res.json();
    console.log('Data length:', data.data?.length);
    process.exit(0);
  } catch (e) {
    console.error('Fetch error:', e);
    process.exit(1);
  }
});
