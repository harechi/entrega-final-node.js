import 'dotenv/config';
import admin from 'firebase-admin';
import fs from 'node:fs';

let serviceAccount;

if (process.env.FIREBASE_PROJECT_ID) {
  serviceAccount = {
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n')
  };
} else {
  const path = process.env.FIREBASE_SERVICE_ACCOUNT_PATH
    || './serviceAccountKey.json';

  if (!fs.existsSync(path)) {
    throw new Error('No se encontraron las credenciales de Firebase.');
  }

  serviceAccount = JSON.parse(
    fs.readFileSync(path, 'utf8')
  );
}

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
}

export const db = admin.firestore();

export const productsCollection = db.collection(
  process.env.FIRESTORE_PRODUCTS_COLLECTION || 'products'
);
