export interface QuantitativeRiskData {
  assetValue: number;
  exposureFactor: number;
  aro: number;
  controlEffectiveness?: number;
  detectionResponse?: number;
}

export interface QuantitativeRiskResult {
  inherentRisk: number;
  residualRisk: number;
  riskRating: string;
  riskLevel: 'Bajo' | 'Medio' | 'Alto' | 'Crítico';
  recommendations: string[];
  sle: number;
  ale: number;
  residualSLE: number;
  residualALE: number;
}

export function calculateQuantitativeRisk(data: QuantitativeRiskData): QuantitativeRiskResult {
  const { 
    assetValue, 
    exposureFactor, 
    aro, 
    controlEffectiveness = 0, 
    detectionResponse = 0 
  } = data;
  
  // Calculate Single Loss Expectancy (SLE)
  const sle = assetValue * exposureFactor;
  
  // Calculate Annual Loss Expectancy (ALE) - inherent risk
  const ale = sle * aro;
  
  // Calculate residual risk after controls
  // Residual SLE = SLE * (1 - controlEffectiveness)
  const residualSLE = sle * (1 - controlEffectiveness);
  
  // Residual ALE = residualSLE * ARO * (1 - detectionResponse * 0.5)
  // The detection and response capability reduces the annual loss partially
  const residualALE = residualSLE * aro * (1 - detectionResponse * 0.5);
  
  // Determine risk level based on ALE
  const riskLevel = getQuantitativeRiskLevel(ale);
  
  // Get recommendations
  const recommendations = getRecommendations(ale, riskLevel);
  
  return {
    inherentRisk: Math.round(ale),
    residualRisk: Math.round(residualALE),
    riskRating: `$${Math.round(ale).toLocaleString()}`,
    riskLevel,
    recommendations,
    sle: Math.round(sle),
    ale: Math.round(ale),
    residualSLE: Math.round(residualSLE),
    residualALE: Math.round(residualALE),
  };
}

function getQuantitativeRiskLevel(ale: number): 'Bajo' | 'Medio' | 'Alto' | 'Crítico' {
  if (ale <= 10000) return 'Bajo';
  if (ale <= 50000) return 'Medio';
  if (ale <= 100000) return 'Alto';
  return 'Crítico';
}

function getRecommendations(ale: number, level: string): string[] {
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
