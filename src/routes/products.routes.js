import { Router } from "express";
import {
  getProduct,
  getProducts,
  createNewProuct,
  deleteProductById,
  updateProductById
} from "../controller/product.controller.js";
import { validateProduct } from "../middlewares/validations.js";
import { verifyToken } from "../middlewares/authJWT.js";

const router = Router();

/**
 * @swagger
 * /products:
 *   get:
 *     summary: Obtiene todos los productos
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: Lista de productos
 */
router.get('/', getProducts);

/**
 * @swagger
 * /products/{id}:
 *   get:
 *     summary: Obtiene producto por ID
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Producto encontrado
 */
router.get('/:id', getProduct);

/**
 * @swagger
 * /products/create:
 *   post:
 *     summary: Crea un nuevo producto
 *     tags: [Products]
 */
router.post('/create', verifyToken, validateProduct, createNewProuct);

router.put('/:id', verifyToken, updateProductById);
router.delete('/:id', verifyToken, deleteProductById);

export default router;
