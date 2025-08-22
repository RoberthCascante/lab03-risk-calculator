export interface RiskRecord {
  id: string;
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
  createdAt: string;
  updatedAt: string;
}

const STORAGE_KEY = 'risk-register:v1';

export function saveRiskToStorage(risk: Omit<RiskRecord, 'id' | 'createdAt' | 'updatedAt'>): RiskRecord {
  const risks = loadRisksFromStorage();
  
  const newRisk: RiskRecord = {
    ...risk,
    id: generateId(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  
  risks.push(newRisk);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(risks));
  
  return newRisk;
}

export function loadRisksFromStorage(): RiskRecord[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading risks from storage:', error);
    return [];
  }
}

export function updateRiskInStorage(id: string, updates: Partial<RiskRecord>): RiskRecord | null {
  const risks = loadRisksFromStorage();
  const index = risks.findIndex(risk => risk.id === id);
  
  if (index === -1) return null;
  
  risks[index] = {
    ...risks[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(risks));
  return risks[index];
}

export function deleteRiskFromStorage(id: string): boolean {
  const risks = loadRisksFromStorage();
  const filteredRisks = risks.filter(risk => risk.id !== id);
  
  if (filteredRisks.length === risks.length) {
    return false; // Risk not found
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredRisks));
  return true;
}

export function clearRiskStorage(): void {
  localStorage.removeItem(STORAGE_KEY);
}

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}
