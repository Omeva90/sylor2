import NextAuth from "next-auth";
import { authConfig } from "../../../../lib/auth";

// App Router expects HTTP method exports, not a default export
const handler = NextAuth(authConfig);

export const GET = handler;
export const POST = handler;

export const runtime = "nodejs"; // ensure Node runtime
export const dynamic = "force-dynamic"; // avoid caching on auth endpoints
