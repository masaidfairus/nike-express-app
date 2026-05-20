import express from 'express'
import { getGenres, getProducts } from '../controllers/productsControllers.js'

export const productsRouter = express.Router()

productsRouter.get('/shoes-types', getGenres)
productsRouter.get('/', getProducts)