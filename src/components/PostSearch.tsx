"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function PostSearch() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [value, setValue] = useState(searchParams.get("q") ?? "");

  useEffect(() => {
    const id = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      const q = value.trim();

      if (q === (params.get("q") ?? "")) return;

      params.delete("page");
      if (q) {
        params.set("q", q);
      } else {
        params.delete("q");
      }

      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
    }, 300);

    return () => clearTimeout(id);
  }, [value, pathname, router, searchParams]);

  return (
    <label style={{ marginBottom: 16 }}>
      Szukaj we wpisach
      <input type="search" value={value} onChange={(e) => setValue(e.target.value)} placeholder="np. qui" />
    </label>
  );
}
