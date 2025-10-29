"use client";
import Link from "next/link";


export default function Topbar() {
return (
<header className="h-16 sticky top-0 z-40 flex items-center justify-between border-b border-white/5 bg-[#0e1116]/80 backdrop-blur px-4 md:px-6">
<div className="flex items-center gap-3 md:hidden">
<Link href="/dashboard" className="text-white font-semibold">Sylor.ai</Link>
</div>
<div className="flex-1" />
<div className="flex items-center gap-2">
<span className="text-sm text-gray-300">Logged in</span>
<div className="size-8 rounded-full bg-white/10" />
</div>
</header>
);
}