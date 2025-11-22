import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import HeaderClient from "../components/HeaderClient";

export const metadata: Metadata = {
  title: "????? - ???? ?????",
  description: "????? ????? ??????? ?????? ????? ?????",
  manifest: "/manifest.json",
  icons: [
    { rel: "icon", url: "/logo.svg" },
    { rel: "apple-touch-icon", url: "/logo.svg" }
  ],
  themeColor: "#16a34a",
  applicationName: "?????"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="rtl bg-white text-gray-900">
        <HeaderClient />
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-6 sm:grid-cols-[260px_1fr]">
          <aside id="sideMenu" className="hidden sm:block">
            <div className="card p-4">
              <h2 className="mb-3 text-sm font-bold text-primary-700">???????</h2>
              <ul className="space-y-2 text-sm">
                {[
                  ["????????", "worship"],
                  ["?????????", "transactions"],
                  ["??????", "family"],
                  ["???????", "creed"],
                  ["???????", "ethics"],
                  ["????? ????", "general"]
                ].map(([title, slug]) => (
                  <li key={slug}>
                    <Link className="block rounded-md px-3 py-2 hover:bg-primary-50" href={`/?cat=${slug}`}>{title}</Link>
                  </li>
                ))}
              </ul>
              <hr className="my-4" />
              <ul className="space-y-2 text-sm">
                <li><Link className="block rounded-md px-3 py-2 hover:bg-primary-50" href="/favorites">???????</Link></li>
                <li><Link className="block rounded-md px-3 py-2 hover:bg-primary-50" href="/about">??? ???????</Link></li>
                <li><Link className="block rounded-md px-3 py-2 hover:bg-primary-50" href="/privacy">????? ????????</Link></li>
              </ul>
            </div>
          </aside>
          <main className="min-h-[70vh]">{children}</main>
        </div>
        <footer className="border-t bg-gray-50">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-6 text-sm text-gray-600">
            <p>? {new Date().getFullYear()} ?????</p>
            <div className="flex items-center gap-4">
              <Link href="/privacy" className="hover:text-primary-700">????????</Link>
              <Link href="/about" className="hover:text-primary-700">???</Link>
            </div>
          </div>
        </footer>
        <script dangerouslySetInnerHTML={{ __html: `
          if ('serviceWorker' in navigator) {
            window.addEventListener('load', function() {
              navigator.serviceWorker.register('/firebase-messaging-sw.js').catch(()=>{});
            });
          }
        `}} />
      </body>
    </html>
  );
}

