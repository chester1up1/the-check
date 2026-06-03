import { BadRequestException } from "@nestjs/common";
import { matchRequestSchema, type MatchRequest } from "@the-check/shared";
import { ZodError } from "zod";

export function parseMatchRequest(input: MatchRequest): MatchRequest {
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
