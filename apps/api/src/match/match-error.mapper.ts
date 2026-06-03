import { BadGatewayException, BadRequestException } from "@nestjs/common";
import { UnsupportedProviderUrlError, UniversalLinkResolverError } from "@the-check/providers";
import { InvalidMatchResponseError } from "./match-response.factory";

export function mapMatchError(error: unknown): never {
  if (error instanceof UnsupportedProviderUrlError) {
    throw new BadRequestException({
      code: "UNSUPPORTED_PROVIDER_URL",
      message: error.message
    });
  }

  if (error instanceof UniversalLinkResolverError) {
    throw new BadGatewayException({
      code: "MUSIC_LINK_RESOLVER_ERROR",
      message: error.message
    });
  }

  if (error instanceof InvalidMatchResponseError) {
    throw new BadRequestException({
      code: "INVALID_MATCH_RESPONSE",
      message: error.message,
      issues: error.causeError.issues
    });
  }

  throw error;
}
