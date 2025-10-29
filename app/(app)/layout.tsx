import "@/app/globals.css";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";


export const metadata = { title: "Sylor.ai" };


export default function AppLayout({ children }: { children: React.ReactNode }) {
return (
<div className="min-h-screen bg-[#0e1116] text-gray-100">
<div className="flex">
<Sidebar />
<div className="flex-1 min-h-screen flex flex-col">
<Topbar />
<main className="p-4 md:p-8">{children}</main>
</div>
</div>
</div>
);
}