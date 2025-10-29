// Server-only Firebase Admin singleton for Next.js (Node runtime)
// Do NOT import this from client components.

import * as admin from "firebase-admin";

declare global {
  // Reuse across hot reloads in dev
  // eslint-disable-next-line no-var
  var __firebaseAdminApp: admin.app.App | undefined;
}

export function getAdminApp(): admin.app.App {
  if (global.__firebaseAdminApp) return global.__firebaseAdminApp;

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!projectId || !clientEmail || !privateKey) {
    throw new Error(
      "Missing Firebase Admin env vars: FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY"
    );
  }

  global.__firebaseAdminApp = admin.initializeApp({
    credential: admin.credential.cert({ projectId, clientEmail, privateKey }),
  });

  return global.__firebaseAdminApp;
}

// Optional helper if you prefer grabbing Firestore directly
export function adminDb() {
  return getAdminApp().firestore();
}
