import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';

import productsRoutes from './src/routes/products.routes.js';
import authRoutes from './src/routes/auth.routes.js';
import {
  notFound,
  errorHandler
} from './src/middlewares/error.middleware.js';

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (_req, res) => {
  res.json({
    message: 'API de productos funcionando'
  });
});

app.use('/api/products', productsRoutes);
app.use('/auth', authRoutes);

app.use(notFound);
app.use(errorHandler);

// Servidor local
if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 3000;

  app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
  });
}

export default app;
