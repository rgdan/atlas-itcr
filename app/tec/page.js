"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
export default function LegacyInstitution() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/itcr/");
  }, [router]);
  return (
    <main id="main" className="wrap">
      <Link className="back-link" href="/itcr/">
        ITCR
      </Link>
    </main>
  );
}
