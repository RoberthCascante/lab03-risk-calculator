export interface QualitativeRiskData {
  likelihood: number;
  impact: number;
  controlEffectiveness?: number;
}

export interface QualitativeRiskResult {
  inherentRisk: number;
  residualRisk: number;
  riskRating: string;
  riskLevel: 'Bajo' | 'Medio' | 'Alto' | 'Crítico';
  recommendations: string[];
}

export function calculateQualitativeRisk(data: QualitativeRiskData): QualitativeRiskResult {
  const { likelihood, impact, controlEffectiveness = 0 } = data;
  
  // Calculate inherent risk (pre-controls)
  const inherentRisk = likelihood * impact;
  
  // Calculate residual risk (post-controls)
  const residualRisk = Math.max(1, inherentRisk * (1 - controlEffectiveness));
  
  // Determine risk level
  const riskLevel = getRiskLevel(inherentRisk);
  
  // Get recommendations
  const recommendations = getRecommendations(inherentRisk, riskLevel);
  
  return {
    inherentRisk,
    residualRisk: Math.round(residualRisk),
    riskRating: `${inherentRisk}/25`,
    riskLevel,
    recommendations,
  };
}

function getRiskLevel(score: number): 'Bajo' | 'Medio' | 'Alto' | 'Crítico' {
  if (score <= 5) return 'Bajo';
  if (score <= 10) return 'Medio';
  if (score <= 15) return 'Alto';
  return 'Crítico';
}

function getRecommendations(score: number, level: string): string[] {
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

export function getRiskColor(level: 'Bajo' | 'Medio' | 'Alto' | 'Crítico'): string {
  switch (level) {
    case 'Bajo':
      return 'bg-green-600';
    case 'Medio':
      return 'bg-yellow-500';
    case 'Alto':
      return 'bg-orange-500';
    case 'Crítico':
      return 'bg-red-600';
    default:
      return 'bg-gray-500';
  }
}
