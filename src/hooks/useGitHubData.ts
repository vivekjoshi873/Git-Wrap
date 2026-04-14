"use client";

import { useState, useEffect } from "react";
import { WrappedStats } from "@/lib/types";
import { processGitHubData } from "@/lib/processData";

export function useGitHubData(username: string) {
  const [stats, setStats] = useState<WrappedStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!username) return;

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`/api/github?username=${username}`);
        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.error || "GitHub API failed");
        }
        const data = await response.json();
        const processed = processGitHubData(data);
        setStats(processed);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [username]);

  return { stats, loading, error };
}
