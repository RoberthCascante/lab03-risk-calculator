import { RiskRecord } from './storage';

export function exportToCSV(risks: RiskRecord[]): void {
  const headers = [
    'ID',
    'Nombre',
    'Descripción',
    'Método de Cálculo',
    'Riesgo Inherente',
    'Riesgo Residual',
    'Puntuación',
    'Nivel de Riesgo',
    'Recomendaciones',
    'Fecha de Creación',
    'Última Actualización'
  ];

  const csvContent = [
    headers.join(','),
    ...risks.map(risk => [
      risk.id,
      `"${risk.name}"`,
      `"${risk.description || ''}"`,
      risk.calculationMethod === 'qualitative' ? 'Cualitativo' : 'Cuantitativo',
      risk.results.inherentRisk,
      risk.results.residualRisk,
      `"${risk.results.riskRating}"`,
      risk.results.riskLevel,
      `"${risk.results.recommendations.join('; ')}"`,
      new Date(risk.createdAt).toLocaleDateString('es-ES'),
      new Date(risk.updatedAt).toLocaleDateString('es-ES')
    ].join(','))
  ].join('\n');

  downloadFile(csvContent, 'registro-riesgos.csv', 'text/csv');
}

export function exportToJSON(risks: RiskRecord[]): void {
  const jsonContent = JSON.stringify(risks, null, 2);
  downloadFile(jsonContent, 'registro-riesgos.json', 'application/json');
}

export function importFromJSON(file: File): Promise<RiskRecord[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const risks = JSON.parse(content) as RiskRecord[];
        
        // Validate the structure
        if (!Array.isArray(risks)) {
          throw new Error('El archivo debe contener un array de riesgos');
        }
        
        // Basic validation of each risk
        for (const risk of risks) {
          if (!risk.id || !risk.name || !risk.calculationMethod || !risk.results) {
            throw new Error('Estructura de riesgo inválida');
          }
        }
        
        resolve(risks);
      } catch (error) {
        reject(error);
      }
    };
    
    reader.onerror = () => reject(new Error('Error al leer el archivo'));
    reader.readAsText(file);
  });
}

function downloadFile(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
