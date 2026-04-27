import { Router } from 'express';
import { CardValidatorController } from '../controllers/CardValidatorController';

const router = Router();
const controller = new CardValidatorController();


router.post('/validate', controller.validate);

export default router;
