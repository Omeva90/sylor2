// src/app/page.tsx
import { redirect } from "next/navigation";

export default function Home() {
  // local dev: always go to login
  redirect("/api/auth/signin");
}
