"use client";

import type { MatchResponse } from "@the-check/shared";
import { useState, type FormEvent } from "react";
import { API_BASE_URL } from "../config/api";

type UseTrackMatchResult = {
  trackUrl: string;
  response: MatchResponse | null;
  error: string | null;
  isLoading: boolean;
  setTrackUrl: (value: string) => void;
  handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
};

export function useTrackMatch(): UseTrackMatchResult {
  const [trackUrl, setTrackUrl] = useState("");
  const [response, setResponse] = useState<MatchResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const result = await fetch(`${API_BASE_URL}/api/match-track`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ url: trackUrl })
      });

      if (!result.ok) {
        const body = await result.json().catch(() => null);
        throw new Error(body?.message ?? "Не вдалося знайти цю пісню.");
      }

      setResponse((await result.json()) as MatchResponse);
    } catch (caughtError) {
      setResponse(null);
      setError(caughtError instanceof Error ? caughtError.message : "Щось пішло не так.");
    } finally {
      setIsLoading(false);
    }
  }

  return {
    trackUrl,
    response,
    error,
    isLoading,
    setTrackUrl,
    handleSubmit
  };
}
