import { ProductService } from '../services/product.service.js';

export const ProductController = {
  async getAll(_req, res) {
    const products = await ProductService.getAll();
    res.status(200).json(products);
  },

  async getById(req, res) {
    const product = await ProductService.getById(req.params.id);
    res.status(200).json(product);
  },

  async create(req, res) {
    const product = await ProductService.create(req.body);
    res.status(201).json({
      message: 'Producto creado correctamente.',
      product
    });
  },

  async update(req, res) {
    const product = await ProductService.update(req.params.id, req.body);
    res.status(200).json({
      message: 'Producto actualizado correctamente.',
      product
    });
  },

  async delete(req, res) {
    await ProductService.delete(req.params.id);
    res.status(200).json({ message: 'Producto eliminado correctamente.' });
  }
};
