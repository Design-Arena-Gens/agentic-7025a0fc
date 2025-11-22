"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getFatwaById, type Fatwa } from "../../src/data/seedFatwas";
import { getFatwaRemote } from "../../src/lib/firebase";

export default function FavoritesPage() {
  const [items, setItems] = useState<Fatwa[]>([]);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favorites") || "[]") as string[];
    Promise.all(favs.map(async (id) => {
      const remote = await getFatwaRemote(id);
      return remote || getFatwaById(id) || null;
    })).then(list => setItems(list.filter(Boolean) as Fatwa[]));
  }, []);

  return (
    <div className="card p-6">
      <h1 className="mb-4 text-xl font-extrabold text-primary-700">???????</h1>
      <ul className="space-y-3">
        {items.map(f => (
          <li key={f.id} className="rounded-lg border p-3 hover:border-primary-200">
            <Link className="font-semibold hover:text-primary-700" href={`/fatwa/${f.id}`}>{f.title}</Link>
            <p className="mt-1 line-clamp-2 text-sm text-gray-600">{f.text}</p>
          </li>
        ))}
        {!items.length && <p className="text-sm text-gray-500">?? ???? ????? ?? ???????.</p>}
      </ul>
    </div>
  );
}

