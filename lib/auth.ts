import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Email from "next-auth/providers/nodemailer";
import { FirestoreAdapter } from "@auth/firebase-adapter";
import { getFirestore } from "firebase-admin/firestore";
import { getAdminApp } from "@/lib/firebaseAdmin";

const app = getAdminApp();
const db = getFirestore(app);

export const authConfig: Parameters<typeof NextAuth>[0] = {
  trustHost: true,
  secret: process.env.NEXTAUTH_SECRET,
  session: { strategy: "jwt" },
  adapter: FirestoreAdapter(db),
  providers: [
    // Enable only what you’ve configured in .env.local
    Google({
      clientId: process.env.AUTH_GOOGLE_ID!,
      clientSecret: process.env.AUTH_GOOGLE_SECRET!,
    }),
    // Email({
    //   server: {
    //     host: process.env.AUTH_EMAIL_SERVER_HOST!,
    //     port: Number(process.env.AUTH_EMAIL_SERVER_PORT || 587),
    //     auth: {
    //       user: process.env.AUTH_EMAIL_SERVER_USER!,
    //       pass: process.env.AUTH_EMAIL_SERVER_PASSWORD!,
    //     },
    //   },
    //   from: process.env.AUTH_EMAIL_FROM!,
    // }),
  ],
};
