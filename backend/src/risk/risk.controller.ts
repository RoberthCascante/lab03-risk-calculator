import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { RiskService } from './risk.service';
import { CreateRiskDto } from './models/create-risk.dto';
import { UpdateRiskDto } from './models/update-risk.dto';
import { RiskResponseDto } from './models/risk-response.dto';

@Controller('risks')
export class RiskController {
  constructor(private readonly riskService: RiskService) {}

  @Post()
  create(@Body() createRiskDto: CreateRiskDto): Promise<RiskResponseDto> {
    return this.riskService.create(createRiskDto);
  }

  @Get()
  findAll(): Promise<RiskResponseDto[]> {
    return this.riskService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Promise<RiskResponseDto> {
    return this.riskService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateRiskDto: UpdateRiskDto,
  ): Promise<RiskResponseDto> {
    return this.riskService.update(id, updateRiskDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.riskService.remove(id);
  }

  @Get('admin/test')
  test(): { ok: boolean } {
    return { ok: true };
  }
}
