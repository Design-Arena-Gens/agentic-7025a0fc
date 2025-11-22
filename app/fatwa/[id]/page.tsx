"use client";
import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getFatwaById, type Fatwa } from "../../../src/data/seedFatwas";
import { getFatwaRemote, incrementViews, initFirebaseClient } from "../../../src/lib/firebase";

export default function FatwaPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const [fatwa, setFatwa] = useState<Fatwa | null>(() => getFatwaById(id) || null);
  const [fav, setFav] = useState(false);

  useEffect(() => {
    initFirebaseClient();
    getFatwaRemote(id).then((remote) => {
      if (remote) setFatwa(remote);
    }).catch(() => {});
    incrementViews(id).catch(()=>{});
  }, [id]);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favorites") || "[]") as string[];
    setFav(favs.includes(id));
  }, [id]);

  const toggleFav = () => {
    const favs = new Set<string>(JSON.parse(localStorage.getItem("favorites") || "[]"));
    if (favs.has(id)) { favs.delete(id); setFav(false); }
    else { favs.add(id); setFav(true); }
    localStorage.setItem("favorites", JSON.stringify(Array.from(favs)));
  };

  const share = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    if (navigator.share) {
      await navigator.share({ title: fatwa?.title, text: fatwa?.text?.slice(0, 120) + "?", url });
    } else {
      await navigator.clipboard.writeText(url);
      alert("?? ??? ?????? ????????");
    }
  };

  if (!fatwa) {
    return (
      <div className="card p-6">
        <p className="text-sm text-gray-600">?????? ??? ?????.</p>
        <Link href="/" className="mt-3 inline-block text-primary-700 hover:underline">???? ????????</Link>
      </div>
    );
  }

  return (
    <Suspense fallback={<div />}> 
      <article className="card p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-xl font-extrabold text-primary-700">{fatwa.title}</h1>
            <p className="mt-1 text-xs text-gray-500">?????: {displayCategory(fatwa.category)}</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn btn-outline" onClick={toggleFav}>{fav ? "????? ?? ???????" : "????? ???????"}</button>
            <button className="btn btn-primary" onClick={share}>??????</button>
          </div>
        </div>
        <div className="prose prose-sm mt-4 max-w-none prose-p:leading-relaxed">
          <p>{fatwa.text}</p>
        </div>
      </article>
    </Suspense>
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
