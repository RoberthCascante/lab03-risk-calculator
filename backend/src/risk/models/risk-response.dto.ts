export class RiskResponseDto {
  id: number;
  name: string;
  description?: string;
  calculationMethod: 'qualitative' | 'quantitative';
  calculationData: Record<string, any>;
  results: {
    inherentRisk: number;
    residualRisk: number;
    riskRating: string;
    riskLevel: 'Bajo' | 'Medio' | 'Alto' | 'Crítico';
    recommendations: string[];
  };
  createdAt: Date;
  updatedAt: Date;
}
