import { Module } from "@nestjs/common";
import { HealthController } from "./health/health.controller";
import { MatchModule } from "./match/match.module";

@Module({
  imports: [MatchModule],
  controllers: [HealthController]
})
export class AppModule {}
