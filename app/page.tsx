import { Suspense } from "react";
import HomeClient from "./_components/HomeClient";

export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <Suspense fallback={<div />}> 
      <HomeClient />
    </Suspense>
  );
}
