import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Heatmap } from './heatmap';
import { getRiskColor } from '@/lib/risk-qualitative';
import { getRiskColor as getQuantitativeRiskColor } from '@/lib/risk-quantitative';
import { useRiskContext } from '@/context/use-risk-context';

export function ResultsPanel() {
  const { state } = useRiskContext();
  const { calculationMethod, calculationData, results } = state;

  if (!calculationMethod) {
    return (
      <div className="w-80 p-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Resumen</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              Selecciona un método de cálculo para ver el resumen en tiempo real.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const getRiskColorFunction = calculationMethod === 'qualitative' 
    ? getRiskColor 
    : getQuantitativeRiskColor;

  return (
    <div className="w-80 p-6 space-y-6">
      {/* Method and Basic Info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Método de Cálculo</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Badge variant="outline" className="text-sm">
              {calculationMethod === 'qualitative' ? 'Cualitativo' : 'Cuantitativo'}
            </Badge>
          </div>
          
          {calculationMethod === 'qualitative' && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Probabilidad:</span>
                <span className="font-medium">{calculationData.likelihood || 0}/5</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Impacto:</span>
                <span className="font-medium">{calculationData.impact || 0}/5</span>
              </div>
              {calculationData.controlEffectiveness !== undefined && (
                <div className="flex justify-between text-sm">
                  <span>Efectividad de Controles:</span>
                  <span className="font-medium">
                    {Math.round((calculationData.controlEffectiveness || 0) * 100)}%
                  </span>
                </div>
              )}
            </div>
          )}
          
          {calculationMethod === 'quantitative' && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Valor del Activo:</span>
                <span className="font-medium">
                  ${(calculationData.assetValue || 0).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Factor de Exposición:</span>
                <span className="font-medium">
                  {Math.round((calculationData.exposureFactor || 0) * 100)}%
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span>ARO:</span>
                <span className="font-medium">{calculationData.aro || 0}</span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Results */}
      {results && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Resultados</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm">Riesgo Inherente:</span>
                <span className="font-medium">
                  {calculationMethod === 'qualitative' 
                    ? `${results.inherentRisk}/25`
                    : `$${results.inherentRisk.toLocaleString()}`
                  }
                </span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm">Riesgo Residual:</span>
                <span className="font-medium">
                  {calculationMethod === 'qualitative' 
                    ? `${results.residualRisk}/25`
                    : `$${results.residualRisk.toLocaleString()}`
                  }
                </span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm">Nivel de Riesgo:</span>
                <Badge 
                  className={cn(
                    'text-white',
                    getRiskColorFunction(results.riskLevel)
                  )}
                >
                  {results.riskLevel}
                </Badge>
              </div>
            </div>
            
            {/* Delta indicator */}
            {results.inherentRisk !== results.residualRisk && (
              <div className="pt-2 border-t">
                <div className="flex items-center justify-between text-sm">
                  <span>Reducción:</span>
                  <span className="font-medium text-green-600">
                    {calculationMethod === 'qualitative' 
                      ? `${results.inherentRisk - results.residualRisk} puntos`
                      : `${Math.round(((results.inherentRisk - results.residualRisk) / results.inherentRisk) * 100)}%`
                    }
                  </span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Heatmap for qualitative method */}
      {calculationMethod === 'qualitative' && calculationData.likelihood && calculationData.impact && (
        <Card>
          <CardContent className="pt-6">
            <Heatmap 
              likelihood={calculationData.likelihood} 
              impact={calculationData.impact}
            />
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function cn(...classes: (string | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}
