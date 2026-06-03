export class UnsupportedProviderUrlError extends Error {
  constructor(url: string) {
    super(`No provider adapter can handle URL: ${url}`);
    this.name = "UnsupportedProviderUrlError";
  }
}

export class UniversalLinkResolverError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "UniversalLinkResolverError";
  }
}
