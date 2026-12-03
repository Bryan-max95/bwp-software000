"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { getStoredDataAsync, INITIAL_CLIENT_CASES } from "@/lib/data";
import { localizeCase } from "@/lib/case-studies";

export function useClientCases() {
  const { language } = useLanguage();
  const [projects, setProjects] = useState(INITIAL_CLIENT_CASES);
  useEffect(() => {
    let subscribed = true;
    void getStoredDataAsync("client_cases", INITIAL_CLIENT_CASES).then(items => {
      if (subscribed) setProjects(items);
    });
    return () => { subscribed = false; };
  }, []);
  return projects.filter(item => item.active).map(item => localizeCase(item, language));
}
