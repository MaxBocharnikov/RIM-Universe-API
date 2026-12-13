import { Router } from 'express';
import { charactersController } from '../controllers';

export const charactersRouter = Router();

charactersRouter.get('/', charactersController.list);
charactersRouter.get('/stats', charactersController.getStats);
charactersRouter.get('/:id', charactersController.getById);
charactersRouter.post('/', charactersController.create);
charactersRouter.put('/:id', charactersController.replace);
charactersRouter.patch('/:id', charactersController.patch);
charactersRouter.delete('/:id', charactersController.remove);

charactersRouter.post('/:id', charactersController.methodNotAllowed);
