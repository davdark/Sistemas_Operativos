import { Router } from 'express';
import { KillerController } from '../controllers/KillerController';
import { InMemoryKillerRepository } from '../../repositories/InMemoryKillerRepository';

const router = Router();
const repository = new InMemoryKillerRepository();
const controller = new KillerController(repository);

router.get('/filter', (req, res) => controller.searchKillers(req, res));
router.get('/:id/strategy', (req, res) => controller.getKillerStrategy(req, res));
router.get('/:id', (req, res) => controller.getKillerById(req, res));
router.get('/', (req, res) => controller.getRoster(req, res));

export default router;
