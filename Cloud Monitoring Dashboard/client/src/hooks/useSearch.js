import { useState, useMemo } from "react";

export const useSearch = (items = [], keys = []) => {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return items;
    const q = query.toLowerCase();
    return items.filter((item) =>
      keys.some((key) => String(item[key] ?? "").toLowerCase().includes(q))
    );
  }, [items, query, keys]);

  return { query, setQuery, filtered };
};
