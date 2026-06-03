import { Injectable } from "@nestjs/common";
import { resolveOdesliLinks } from "@the-check/providers";
import type { MatchRequest, MatchResponse } from "@the-check/shared";
import { mapMatchError } from "./match-error.mapper";
import { parseMatchRequest } from "./match-request.parser";
import { createMatchResponse } from "./match-response.factory";

@Injectable()
export class MatchService {
  async matchTrack(input: MatchRequest): Promise<MatchResponse> {
    const request = parseMatchRequest(input);

    try {
      const { source, candidates } = await resolveOdesliLinks(request.url);
      return createMatchResponse(source, candidates);
    } catch (error) {
      mapMatchError(error);
    }
  }
}
