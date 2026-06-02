import { BadGatewayException, BadRequestException, Injectable } from "@nestjs/common";
import { rankCandidates } from "@the-check/matching";
import {
  UnsupportedProviderUrlError,
  UniversalLinkResolverError,
  resolveOdesliLinks,
  type SearchCandidate
} from "@the-check/providers";
import {
  matchRequestSchema,
  matchResponseSchema,
  type MatchCandidate,
  type MatchRequest,
  type MatchResponse
} from "@the-check/shared";
import { ZodError } from "zod";

const confidenceThreshold = 0.72;

@Injectable()
export class MatchService {
  async matchTrack(input: MatchRequest): Promise<MatchResponse> {
    const request = this.parseRequest(input);

    try {
      const { source, candidates } = await resolveOdesliLinks(request.url);

      const response = {
        source,
        matches: rankCandidates(source, candidates.map(toMatchCandidate)),
        confidenceThreshold
      };

      return matchResponseSchema.parse(response);
    } catch (error) {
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

      if (error instanceof ZodError) {
        throw new BadRequestException({
          code: "INVALID_MATCH_RESPONSE",
          message: "Match response failed validation",
          issues: error.issues
        });
      }

      throw error;
    }
  }

  private parseRequest(input: MatchRequest): MatchRequest {
    try {
      return matchRequestSchema.parse(input);
    } catch (error) {
      if (error instanceof ZodError) {
        throw new BadRequestException({
          code: "INVALID_MATCH_REQUEST",
          message: "Request body must include a valid track URL",
          issues: error.issues
        });
      }

      throw error;
    }
  }
}

function toMatchCandidate(candidate: SearchCandidate): MatchCandidate {
  return {
    ...candidate,
    confidence: 0
  };
}
