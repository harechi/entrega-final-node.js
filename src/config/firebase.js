import 'dotenv/config';
import admin from 'firebase-admin';
import fs from 'node:fs';

const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH || './serviceAccountKey.json';

if (!fs.existsSync(serviceAccountPath)) {
  throw new Error(
    `No se encontró ${serviceAccountPath}. Descargá la clave de cuenta de servicio de Firebase y guardala en la raíz del proyecto.`
  );
}

const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, 'utf8'));

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
}

export const db = admin.firestore();
export const productsCollection = db.collection(
  process.env.FIRESTORE_PRODUCTS_COLLECTION || 'products'
);
