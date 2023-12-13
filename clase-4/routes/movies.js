import { Router } from 'express'

import { MovieController } from '../controllers/movies.js'
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

export const moviesRouter = Router()

moviesRouter.get('/', MovieController.getAll)
moviesRouter.post('/', MovieController.create)

moviesRouter.get('/:id', MovieController.getById)
moviesRouter.delete('/:id', MovieController.delete)
moviesRouter.patch('/:id', MovieController.update)
