// lib/firebaseAdmin.ts
import * as admin from "firebase-admin";

let app: admin.app.App;

if (!admin.apps.length) {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
  if (!raw) throw new Error("FIREBASE_SERVICE_ACCOUNT_KEY missing");

  const svc = JSON.parse(raw);

  // Optional sanity logs (remove after it works)
  console.log("[ADMIN] project_id:", svc.project_id);
  console.log("[ADMIN] client_email:", svc.client_email);

  process.env.GOOGLE_CLOUD_PROJECT ||= svc.project_id;
  process.env.FIREBASE_PROJECT_ID ||= svc.project_id;

  app = admin.initializeApp({
    credential: admin.credential.cert({
      projectId: svc.project_id,
      clientEmail: svc.client_email,
      // IMPORTANT: convert escaped newlines into real ones
      privateKey: (svc.private_key as string).replace(/\\n/g, "\n"),
    }),
    projectId: svc.project_id,
  });
} else {
  app = admin.app();
}

export const adminDb = admin.firestore(app);
export const adminAuth = admin.auth(app);
