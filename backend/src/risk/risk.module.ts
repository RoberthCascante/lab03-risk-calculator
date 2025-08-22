import { Module } from '@nestjs/common';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { RiskController } from './risk.controller';
import { RiskService } from './risk.service';
import { Risk } from './entities/risk.entity';

@Module({
  imports: [MikroOrmModule.forFeature([Risk])],
  controllers: [RiskController],
  providers: [RiskService],
  exports: [RiskService],
})
export class RiskModule {}
