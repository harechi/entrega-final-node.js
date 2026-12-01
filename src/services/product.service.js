import { ProductModel } from '../models/product.model.js';

function validateProduct(data, partial = false) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    const error = new Error('El body debe ser un objeto JSON.');
    error.status = 400;
    throw error;
  }

  const allowedFields = ['title', 'price', 'category', 'description', 'stock'];
  const clean = {};

  for (const field of allowedFields) {
    if (data[field] !== undefined) clean[field] = data[field];
  }

  if (!partial) {
    for (const field of ['title', 'price', 'category']) {
      if (clean[field] === undefined || clean[field] === '') {
        const error = new Error(`El campo '${field}' es obligatorio.`);
        error.status = 400;
        throw error;
      }
    }
  }

  if (clean.title !== undefined && (typeof clean.title !== 'string' || !clean.title.trim())) {
    const error = new Error('title debe ser un texto no vacío.');
    error.status = 400;
    throw error;
  }
  if (clean.category !== undefined && (typeof clean.category !== 'string' || !clean.category.trim())) {
    const error = new Error('category debe ser un texto no vacío.');
    error.status = 400;
    throw error;
  }
  if (clean.price !== undefined && (typeof clean.price !== 'number' || clean.price < 0)) {
    const error = new Error('price debe ser un número mayor o igual a cero.');
    error.status = 400;
    throw error;
  }
  if (clean.stock !== undefined && (!Number.isInteger(clean.stock) || clean.stock < 0)) {
    const error = new Error('stock debe ser un entero mayor o igual a cero.');
    error.status = 400;
    throw error;
  }

  if (Object.keys(clean).length === 0) {
    const error = new Error('No se recibieron campos válidos para guardar.');
    error.status = 400;
    throw error;
  }

  return clean;
}

export const ProductService = {
  getAll() {
    return ProductModel.findAll();
  },

  async getById(id) {
    const product = await ProductModel.findById(id);
    if (!product) {
      const error = new Error('Producto no encontrado.');
      error.status = 404;
      throw error;
    }
    return product;
  },

  create(data) {
    return ProductModel.create(validateProduct(data));
  },

  async update(id, data) {
    const product = await ProductModel.update(id, validateProduct(data, true));
    if (!product) {
      const error = new Error('Producto no encontrado.');
      error.status = 404;
      throw error;
    }
    return product;
  },

  async delete(id) {
    const deleted = await ProductModel.delete(id);
    if (!deleted) {
      const error = new Error('Producto no encontrado.');
      error.status = 404;
      throw error;
    }
  }
};
