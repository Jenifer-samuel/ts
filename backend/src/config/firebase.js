import admin from 'firebase-admin';
import { env } from './env.js';

let bucket;

export function initFirebase() {
  if (!env.FIREBASE_PROJECT_ID || !env.FIREBASE_CLIENT_EMAIL || !env.FIREBASE_PRIVATE_KEY || !env.FIREBASE_STORAGE_BUCKET) {
    console.warn('Firebase config missing. Upload routes will fail until configured.');
    return;
  }

  if (!admin.apps.length) {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: env.FIREBASE_PROJECT_ID,
        clientEmail: env.FIREBASE_CLIENT_EMAIL,
        privateKey: env.FIREBASE_PRIVATE_KEY
      }),
      storageBucket: env.FIREBASE_STORAGE_BUCKET
    });
  }

  bucket = admin.storage().bucket();
}

export function getBucket() {
  if (!bucket) {
    throw new Error('Firebase storage is not initialized.');
  }

  return bucket;
}
