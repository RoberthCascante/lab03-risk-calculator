import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { RegisterTable, RegisterActions } from '@/features/risk-register';
import { useRiskContext } from '@/context/use-risk-context';
import { loadRisksFromStorage, deleteRiskFromStorage, clearRiskStorage } from '@/lib/storage';
import { getRiskColor } from '@/lib/risk-qualitative';
import { getRiskColor as getQuantitativeRiskColor } from '@/lib/risk-quantitative';
import { X } from 'lucide-react';

export function RegistroPage() {
  const { state, dispatch } = useRiskContext();
  const { risks } = state;
  const [selectedRisk, setSelectedRisk] = useState<any>(null);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    // Load risks from localStorage on component mount
    const storedRisks = loadRisksFromStorage();
    dispatch({ type: 'SET_RISKS', payload: storedRisks });
  }, [dispatch]);

  const handleDelete = (id: string) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este riesgo?')) {
      deleteRiskFromStorage(id);
      dispatch({ type: 'DELETE_RISK', payload: id });
    }
  };

  const handleView = (risk: any) => {
    setSelectedRisk(risk);
    setShowDetails(true);
  };

  const handleEdit = (risk: any) => {
    // For now, just view the risk details
    // In a full implementation, this would open an edit form
    setSelectedRisk(risk);
    setShowDetails(true);
  };

  const handleImport = (importedRisks: any[]) => {
    // Add imported risks to storage and state
    importedRisks.forEach(risk => {
      const savedRisk = { ...risk, id: Date.now().toString() + Math.random().toString(36).substr(2, 9) };
      dispatch({ type: 'ADD_RISK', payload: savedRisk });
    });
  };

  const handleClear = () => {
    clearRiskStorage();
    dispatch({ type: 'SET_RISKS', payload: [] });
  };

  const getRiskColorFunction = (calculationMethod: string, riskLevel: string) => {
    return calculationMethod === 'qualitative' 
      ? getRiskColor(riskLevel as any)
      : getQuantitativeRiskColor(riskLevel as any);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto py-8">
        <div className="flex gap-8">
          {/* Main Content */}
          <div className="flex-1">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Registro de Riesgos</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">
                      Gestiona y visualiza todos los riesgos calculados
                    </p>
                  </div>
                  <div className="text-sm text-gray-500">
                    {risks.length} riesgo{risks.length !== 1 ? 's' : ''} en total
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <RegisterActions 
                  risks={risks}
                  onImport={handleImport}
                  onClear={handleClear}
                />
                
                <RegisterTable
                  risks={risks}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onView={handleView}
                />
              </CardContent>
            </Card>
          </div>

          {/* Details Panel */}
          {showDetails && selectedRisk && (
            <div className="w-96">
              <Card className="sticky top-8">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">Detalles del Riesgo</CardTitle>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowDetails(false)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Basic Info */}
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">{selectedRisk.name}</h3>
                    {selectedRisk.description && (
                      <p className="text-sm text-gray-600">{selectedRisk.description}</p>
                    )}
                  </div>

                  {/* Method */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Método de Cálculo</h4>
                    <Badge variant="outline">
                      {selectedRisk.calculationMethod === 'qualitative' ? 'Cualitativo' : 'Cuantitativo'}
                    </Badge>
                  </div>

                  {/* Results */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Resultados</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Riesgo Inherente:</span>
                        <span className="font-medium">
                          {selectedRisk.calculationMethod === 'qualitative' 
                            ? `${selectedRisk.results.inherentRisk}/25`
                            : `$${selectedRisk.results.inherentRisk.toLocaleString()}`
                          }
                        </span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Riesgo Residual:</span>
                        <span className="font-medium">
                          {selectedRisk.calculationMethod === 'qualitative' 
                            ? `${selectedRisk.results.residualRisk}/25`
                            : `$${selectedRisk.results.residualRisk.toLocaleString()}`
                          }
                        </span>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Nivel de Riesgo:</span>
                        <Badge 
                          className={`text-white ${getRiskColorFunction(selectedRisk.calculationMethod, selectedRisk.results.riskLevel)}`}
                        >
                          {selectedRisk.results.riskLevel}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Recommendations */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Recomendaciones</h4>
                    <ul className="space-y-1">
                      {selectedRisk.results.recommendations.map((rec: string, index: number) => (
                        <li key={index} className="text-sm text-gray-700 flex items-start">
                          <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Dates */}
                  <div className="pt-4 border-t">
                    <div className="space-y-1 text-sm text-gray-500">
                      <div>Creado: {new Date(selectedRisk.createdAt).toLocaleDateString('es-ES')}</div>
                      <div>Actualizado: {new Date(selectedRisk.updatedAt).toLocaleDateString('es-ES')}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
