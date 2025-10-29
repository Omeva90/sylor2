import * as admin from "firebase-admin";

let app: admin.app.App;

function loadServiceAccount(): {
  project_id: string;
  client_email: string;
  private_key: string;
} {
  const b64 = process.env.FIREBASE_SERVICE_ACCOUNT_BASE64;
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;

  if (!b64 && !raw) {
    throw new Error("Missing FIREBASE_SERVICE_ACCOUNT_BASE64 or FIREBASE_SERVICE_ACCOUNT_KEY");
  }

  let jsonStr: string;
  if (b64) {
    jsonStr = Buffer.from(b64, "base64").toString("utf8");
  } else {
    jsonStr = raw as string;
  }

  const svc = JSON.parse(jsonStr);

  // normalize private key newlines
  if (typeof svc.private_key === "string") {
    svc.private_key = svc.private_key.includes("\\n")
      ? svc.private_key.replace(/\\n/g, "\n")
      : svc.private_key;
  }

  return svc;
}

if (!admin.apps.length) {
  const svc = loadServiceAccount();

  // (Temporary sanity logs — remove when stable)
  console.log("[ADMIN] project_id:", svc.project_id);
  console.log("[ADMIN] client_email:", svc.client_email);

  process.env.GOOGLE_CLOUD_PROJECT ||= svc.project_id;
  process.env.FIREBASE_PROJECT_ID ||= svc.project_id;

  app = admin.initializeApp({
    credential: admin.credential.cert({
      projectId: svc.project_id,
      clientEmail: svc.client_email,
      privateKey: svc.private_key,
    }),
    projectId: svc.project_id,
  });
} else {
  app = admin.app();
}

export const adminDb = admin.firestore(app);
export const adminAuth = admin.auth(app);
