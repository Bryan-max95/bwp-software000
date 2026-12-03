"use client";

import { useEffect, useState } from "react";
import { getStoredDataAsync } from "@/lib/data";

type PublishedRecord = { active: boolean; order: number };

export function usePublishedCatalog<T extends PublishedRecord>(key: string, defaults: T[]) {
  const [records, setRecords] = useState(defaults);
  useEffect(() => {
    let current = true;
    void getStoredDataAsync(key, defaults).then(data => {
      if (current && Array.isArray(data)) setRecords(data);
    });
    return () => { current = false; };
  }, [key, defaults]);

  return records.filter(record => record.active).sort((a, b) => a.order - b.order);
}
