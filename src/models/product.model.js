import { productsCollection } from '../config/firebase.js';

export const ProductModel = {
  async findAll() {
    const snapshot = await productsCollection.get();
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  },

  async findById(id) {
    const doc = await productsCollection.doc(id).get();
    if (!doc.exists) return null;
    return { id: doc.id, ...doc.data() };
  },

  async create(data) {
    const docRef = await productsCollection.add({
      ...data,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    const created = await docRef.get();
    return { id: created.id, ...created.data() };
  },

  async update(id, data) {
    const docRef = productsCollection.doc(id);
    const doc = await docRef.get();
    if (!doc.exists) return null;

    await docRef.update({
      ...data,
      updatedAt: new Date().toISOString()
    });

    const updated = await docRef.get();
    return { id: updated.id, ...updated.data() };
  },

  async delete(id) {
    const docRef = productsCollection.doc(id);
    const doc = await docRef.get();
    if (!doc.exists) return false;

    await docRef.delete();
    return true;
  }
};
