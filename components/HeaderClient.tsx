"use client";
import Link from "next/link";
import Image from "next/image";

export default function HeaderClient() {
  const toggleMenu = () => {
    const el = document.getElementById("sideMenu");
    if (el) el.classList.toggle("hidden");
  };
  return (
    <header className="sticky top-0 z-30 border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <button id="menuButton" className="btn btn-outline px-3 py-1 sm:hidden" onClick={toggleMenu}>
          ?
        </button>
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo.svg" alt="?????" width={28} height={28} />
          <span className="text-lg font-extrabold text-primary-700">?????</span>
        </Link>
        <nav className="hidden sm:flex items-center gap-3">
          <Link className="btn btn-outline" href="/favorites">???????</Link>
          <Link className="btn btn-outline" href="/about">???</Link>
          <Link className="btn btn-primary" href="/ask">???? ??????</Link>
        </nav>
      </div>
    </header>
  );
}

