"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getFatwas } from "../../src/data/seedFatwas";
import { initFirebaseClient, listLatestFatwas } from "../../src/lib/firebase";

export default function HomeClient() {
  const params = useSearchParams();
  const category = params.get("cat") || "all";
  const [query, setQuery] = useState("");
  const [fatwas, setFatwas] = useState(() => getFatwas());

  useEffect(() => {
    initFirebaseClient();
    listLatestFatwas().then((remote) => {
      if (remote && remote.length) setFatwas(remote);
    }).catch(() => {});
  }, []);

  const filtered = useMemo(() => {
    return fatwas.filter(f => {
      const catOk = category === "all" ? true : f.category === category;
      const q = query.trim();
      const qOk = !q || f.title.includes(q) || f.text.includes(q);
      return catOk && qOk;
    });
  }, [fatwas, category, query]);

  const mostRead = useMemo(() => [...fatwas].sort((a,b)=> (b.views||0)-(a.views||0)).slice(0,5), [fatwas]);
  const latest = useMemo(() => [...fatwas].sort((a,b)=> (b.createdAt||0)-(a.createdAt||0)).slice(0,5), [fatwas]);

  return (
    <div className="space-y-6">
      <section className="card p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-xl font-extrabold text-primary-700">???? ???????</h1>
          <div className="flex items-center gap-2">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="???? ?? ????..."
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-200 sm:w-80"
            />
            <Link href="/ask" className="btn btn-primary">???? ??????</Link>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="card p-4">
          <h2 className="mb-3 text-lg font-bold text-primary-700">??????? ???????</h2>
          <ul className="space-y-3">
            {latest.map(f => (
              <li key={f.id} className="border-b pb-3 last:border-none last:pb-0">
                <Link className="hover:text-primary-700" href={`/fatwa/${f.id}`}>{f.title}</Link>
                <div className="mt-1 text-xs text-gray-500">{displayCategory(f.category)} ? {new Date(f.createdAt || Date.now()).toLocaleDateString("ar")}</div>
              </li>
            ))}
            {!latest.length && <p className="text-sm text-gray-500">?? ???? ?????? ??????.</p>}
          </ul>
        </div>
        <div className="card p-4">
          <h2 className="mb-3 text-lg font-bold text-primary-700">?????? ?????</h2>
          <ul className="space-y-3">
            {mostRead.map(f => (
              <li key={f.id} className="border-b pb-3 last:border-none last:pb-0">
                <Link className="hover:text-primary-700" href={`/fatwa/${f.id}`}>{f.title}</Link>
                <div className="mt-1 text-xs text-gray-500">{(f.views || 0).toLocaleString("ar")} ??????</div>
              </li>
            ))}
            {!mostRead.length && <p className="text-sm text-gray-500">?? ???? ?????? ??????.</p>}
          </ul>
        </div>
      </section>

      <section className="card p-4">
        <h2 className="mb-3 text-lg font-bold text-primary-700">???????</h2>
        <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {filtered.map(f => (
            <li key={f.id} className="rounded-lg border p-3 hover:border-primary-200">
              <Link href={`/fatwa/${f.id}`} className="block">
                <p className="font-semibold">{f.title}</p>
                <p className="mt-1 line-clamp-2 text-sm text-gray-600">{f.text}</p>
              </Link>
            </li>
          ))}
          {!filtered.length && <p className="text-sm text-gray-500">?? ???? ????? ??????.</p>}
        </ul>
      </section>
    </div>
  );
}

function displayCategory(c: string) {
  switch (c) {
    case "worship": return "????????";
    case "transactions": return "?????????";
    case "family": return "??????";
    case "creed": return "???????";
    case "ethics": return "???????";
    default: return "????? ????";
  }
}

