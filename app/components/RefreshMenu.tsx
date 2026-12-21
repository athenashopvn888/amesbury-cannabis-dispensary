"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function RefreshMenu() {
  const router = useRouter();
  const path = usePathname();
  useEffect(() => {
    if (!/^\/(?:tv2?|menu|products|items)(?:\/|$)/.test(path)) return;
    const interval = setInterval(() => { if (!document.hidden) router.refresh(); }, 60_000);
    return () => clearInterval(interval);
  }, [router, path]);
  return null;
}
