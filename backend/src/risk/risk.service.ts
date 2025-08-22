import { Injectable, NotFoundException } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/core';
import { Risk } from './entities/risk.entity';
import { CreateRiskDto } from './models/create-risk.dto';
import { UpdateRiskDto } from './models/update-risk.dto';
import { RiskResponseDto } from './models/risk-response.dto';

@Injectable()
export class RiskService {
  constructor(private readonly em: EntityManager) {}

  async create(createRiskDto: CreateRiskDto): Promise<RiskResponseDto> {
    const risk = new Risk();
    risk.name = createRiskDto.name;
    risk.description = createRiskDto.description;
    risk.calculationMethod = createRiskDto.calculationMethod;
    risk.calculationData = createRiskDto.calculationData;
    
    // Calculate risk results
    risk.results = this.calculateRiskResults(createRiskDto);
    
    await this.em.persistAndFlush(risk);
    return this.mapToResponseDto(risk);
  }

  async findAll(): Promise<RiskResponseDto[]> {
    const risks = await this.em.find(Risk, {}, { orderBy: { createdAt: 'DESC' } });
    return risks.map(risk => this.mapToResponseDto(risk));
  }

  async findOne(id: number): Promise<RiskResponseDto> {
    const risk = await this.em.findOne(Risk, { id });
    if (!risk) {
      throw new NotFoundException(`Risk with ID ${id} not found`);
    }
    return this.mapToResponseDto(risk);
  }

  async update(id: number, updateRiskDto: UpdateRiskDto): Promise<RiskResponseDto> {
    const risk = await this.em.findOne(Risk, { id });
    if (!risk) {
      throw new NotFoundException(`Risk with ID ${id} not found`);
    }

    if (updateRiskDto.name) risk.name = updateRiskDto.name;
    if (updateRiskDto.description !== undefined) risk.description = updateRiskDto.description;
    if (updateRiskDto.calculationMethod) risk.calculationMethod = updateRiskDto.calculationMethod;
    if (updateRiskDto.calculationData) {
      risk.calculationData = updateRiskDto.calculationData;
      // Recalculate results if calculation data changed
      risk.results = this.calculateRiskResults({
        name: risk.name,
        description: risk.description,
        calculationMethod: risk.calculationMethod,
        calculationData: risk.calculationData,
      });
    }

    await this.em.flush();
    return this.mapToResponseDto(risk);
  }

  async remove(id: number): Promise<void> {
    const risk = await this.em.findOne(Risk, { id });
    if (!risk) {
      throw new NotFoundException(`Risk with ID ${id} not found`);
    }
    await this.em.removeAndFlush(risk);
  }

  private calculateRiskResults(data: CreateRiskDto) {
    if (data.calculationMethod === 'qualitative') {
      return this.calculateQualitativeRisk(data.calculationData);
    } else {
      return this.calculateQuantitativeRisk(data.calculationData);
    }
  }

  private calculateQualitativeRisk(data: Record<string, any>) {
    const likelihood = data.likelihood || 1;
    const impact = data.impact || 1;
    const inherentRisk = likelihood * impact;
    
    // Apply controls if provided
    const controlEffectiveness = data.controlEffectiveness || 0;
    const residualRisk = Math.max(1, inherentRisk * (1 - controlEffectiveness));
    
    const riskLevel = this.getRiskLevel(inherentRisk);
    const recommendations = this.getRecommendations(inherentRisk, riskLevel);
    
    return {
      inherentRisk,
      residualRisk: Math.round(residualRisk),
      riskRating: `${inherentRisk}/25`,
      riskLevel,
      recommendations,
    };
  }

  private calculateQuantitativeRisk(data: Record<string, any>) {
    const assetValue = data.assetValue || 0;
    const exposureFactor = data.exposureFactor || 0;
    const aro = data.aro || 0;
    
    const sle = assetValue * exposureFactor;
    const ale = sle * aro;
    
    // Apply controls for residual risk
    const controlEffectiveness = data.controlEffectiveness || 0;
    const detectionResponse = data.detectionResponse || 0;
    
    const residualSLE = sle * (1 - controlEffectiveness);
    const residualALE = residualSLE * aro * (1 - detectionResponse * 0.5);
    
    const riskLevel = this.getQuantitativeRiskLevel(ale);
    const recommendations = this.getRecommendations(ale, riskLevel);
    
    return {
      inherentRisk: Math.round(ale),
      residualRisk: Math.round(residualALE),
      riskRating: `$${Math.round(ale).toLocaleString()}`,
      riskLevel,
      recommendations,
    };
  }

  private getRiskLevel(score: number): 'Bajo' | 'Medio' | 'Alto' | 'Crítico' {
    if (score <= 5) return 'Bajo';
    if (score <= 10) return 'Medio';
    if (score <= 15) return 'Alto';
    return 'Crítico';
  }

  private getQuantitativeRiskLevel(ale: number): 'Bajo' | 'Medio' | 'Alto' | 'Crítico' {
    if (ale <= 10000) return 'Bajo';
    if (ale <= 50000) return 'Medio';
    if (ale <= 100000) return 'Alto';
    return 'Crítico';
  }

  private getRecommendations(score: number, level: string): string[] {
    const recommendations: string[] = [];
    
    if (level === 'Crítico') {
      recommendations.push('Implementar controles inmediatos');
      recommendations.push('Revisar arquitectura de seguridad');
      recommendations.push('Considerar transferencia de riesgo');
    } else if (level === 'Alto') {
      recommendations.push('Implementar controles de mitigación');
      recommendations.push('Monitoreo continuo');
    } else if (level === 'Medio') {
      recommendations.push('Implementar controles básicos');
      recommendations.push('Revisión periódica');
    } else {
      recommendations.push('Mantener controles existentes');
      recommendations.push('Monitoreo rutinario');
    }
    
    return recommendations;
  }

  private mapToResponseDto(risk: Risk): RiskResponseDto {
    return {
      id: risk.id,
      name: risk.name,
      description: risk.description,
      calculationMethod: risk.calculationMethod,
      calculationData: risk.calculationData,
      results: risk.results,
      createdAt: risk.createdAt,
      updatedAt: risk.updatedAt,
    };
  }
}
