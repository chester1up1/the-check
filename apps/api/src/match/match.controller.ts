import { Body, Controller, Inject, Post } from "@nestjs/common";
import type { MatchRequest, MatchResponse } from "@the-check/shared";
import { MatchService } from "./match.service";

@Controller("api/match-track")
export class MatchController {
  constructor(@Inject(MatchService) private readonly matchService: MatchService) {}

  @Post()
  matchTrack(@Body() body: MatchRequest): Promise<MatchResponse> {
    return this.matchService.matchTrack(body);
  }
}
