"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function SetupPage() {
  const router = useRouter();
  const params = useSearchParams();
  const sessionId = params.get("session_id") || "";

  const [businessName, setBusinessName] = useState("");
  const [forwardPhone, setForwardPhone] = useState("");
  const [baseZip, setBaseZip] = useState("");
  const [radiusMiles, setRadiusMiles] = useState(25);
  const [crewSize, setCrewSize] = useState(1);
  const [travelBufferMins, setTravelBufferMins] = useState(20);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    if (!sessionId) { setErr("Missing session_id in URL."); return; }
    setLoading(true);
    try {
      const r = await fetch(`/api/tenant/upsert?session_id=${encodeURIComponent(sessionId)}`,{
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({ businessName, forwardPhone, baseZip, radiusMiles, crewSize, travelBufferMins }),
      });
      const j = await r.json().catch(()=> ({}));
      if (!r.ok) throw new Error(j?.error || "Save failed");
      router.push("/dashboard");
    } catch (e:any) {
      setErr(e?.message || "Save failed");
    } finally { setLoading(false); }
  }

  return (
    <main className="max-w-xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-6">Business Setup</h1>
      {err && <div className="mb-4 rounded bg-red-100 text-red-700 p-3 text-sm">{err}</div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="businessName" className="block font-medium mb-1">Business Name</label>
          <input id="businessName" className="w-full p-2 border rounded" value={businessName}
                 onChange={e=>setBusinessName(e.target.value)} placeholder="Your company name" required/>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="forwardPhone" className="block font-medium mb-1">Forward calls to</label>
            <input id="forwardPhone" className="w-full p-2 border rounded" value={forwardPhone}
                   onChange={e=>setForwardPhone(e.target.value)} placeholder="+18185551234" required/>
          </div>
          <div>
            <label htmlFor="baseZip" className="block font-medium mb-1">Base ZIP</label>
            <input id="baseZip" className="w-full p-2 border rounded" value={baseZip}
                   onChange={e=>setBaseZip(e.target.value)} placeholder="91306" required/>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label htmlFor="radiusMiles" className="block font-medium mb-1">Radius (mi)</label>
            <input id="radiusMiles" type="number" className="w-full p-2 border rounded" value={radiusMiles}
                   onChange={e=>setRadiusMiles(Number(e.target.value))} min={0} max={200} required/>
          </div>
          <div>
            <label htmlFor="crewSize" className="block font-medium mb-1">Crew size</label>
            <input id="crewSize" type="number" className="w-full p-2 border rounded" value={crewSize}
                   onChange={e=>setCrewSize(Number(e.target.value))} min={1} max={100} required/>
          </div>
          <div>
            <label htmlFor="travelBufferMins" className="block font-medium mb-1">Travel buffer (min)</label>
            <input id="travelBufferMins" type="number" className="w-full p-2 border rounded" value={travelBufferMins}
                   onChange={e=>setTravelBufferMins(Number(e.target.value))} min={0} max={240} required/>
          </div>
        </div>
        <button type="submit" disabled={loading || !sessionId} className="w-full bg-black text-white p-2 rounded">
          {loading ? "Saving…" : "Save settings"}
        </button>
      </form>
    </main>
  );
}
