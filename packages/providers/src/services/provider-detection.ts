import { UnsupportedProviderUrlError } from "../errors";
import type { ProviderAdapter } from "../types";

export function detectProviderAdapter(url: string, adapters: ProviderAdapter[]): ProviderAdapter {
  const adapter = adapters.find((candidate) => candidate.canHandleUrl(url));

  if (!adapter) {
    throw new UnsupportedProviderUrlError(url);
  }

  return adapter;
}
