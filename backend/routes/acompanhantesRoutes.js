import express from 'express';
import acompanhantesController from '../controllers/acompanhantesController.js';

const router = express.Router();
const controller = new acompanhantesController();

router.get('/acompanhantes', controller.listar);
router.post('/acompanhantes', controller.criar);
router.put('/acompanhantes/:id', controller.editar);
router.delete('/acompanhantes/:id', controller.excluir);
export default router;