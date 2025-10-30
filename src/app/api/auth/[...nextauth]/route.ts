// src/app/api/auth/[...nextauth]/route.ts
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// we export this so you can use it later if you want
export const authOptions = {
  secret: process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET,
  trustHost: true,
  session: { strategy: "jwt" as const },
  providers: [
    Credentials({
      name: "Local Login",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      // v5 signature is (credentials, request)
      async authorize(credentials, _req) {
        const email = credentials?.email as string | undefined;
        const password = credentials?.password as string | undefined;

        // no email or password → fail = go back to login
        if (!email || !password) return null;

        // ✅ local-only: accept anything, but return a VALID user shape
        return {
          id: "1",
          name: "Local Dev User",
          email: email as string, // <- IMPORTANT: make it string
        };
      },
    }),
  ],
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
