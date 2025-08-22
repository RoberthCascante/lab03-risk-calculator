import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Circle, ArrowLeft, ArrowRight, Save, Download, FileText } from 'lucide-react';
import { QualitativeForm, QuantitativeForm, ResultsPanel } from '@/features/risk-calculator';
import { useRiskContext } from '@/context/use-risk-context';
import { saveRiskToStorage } from '@/lib/storage';
import { exportToCSV, exportToJSON } from '@/lib/exporters';
import { getRiskColor } from '@/lib/risk-qualitative';
import { getRiskColor as getQuantitativeRiskColor } from '@/lib/risk-quantitative';

const steps = [
  { id: 0, title: 'Datos', description: 'Seleccionar método e ingresar datos' },
  { id: 1, title: 'Cálculo', description: 'Procesar y calcular riesgo' },
  { id: 2, title: 'Resultados', description: 'Ver resultados y recomendaciones' },
];

export function CalcularPage() {
  const { state, dispatch } = useRiskContext();
  const { calculationMethod, calculationData, results, currentStep } = state;
  const [riskName, setRiskName] = useState('');
  const [riskDescription, setRiskDescription] = useState('');

  const handleMethodChange = (method: 'qualitative' | 'quantitative') => {
    dispatch({ type: 'SET_CALCULATION_METHOD', payload: method });
    dispatch({ type: 'SET_CALCULATION_DATA', payload: {} });
    dispatch({ type: 'SET_RESULTS', payload: null });
  };

  const handleNext = () => {
    if (currentStep < 2) {
      dispatch({ type: 'SET_CURRENT_STEP', payload: currentStep + 1 });
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      dispatch({ type: 'SET_CURRENT_STEP', payload: currentStep - 1 });
    }
  };

  const handleSaveToRegister = () => {
    if (!results || !calculationMethod || !riskName) return;

    const risk = {
      name: riskName,
      description: riskDescription,
      calculationMethod,
      calculationData,
      results,
    };

    const savedRisk = saveRiskToStorage(risk);
    dispatch({ type: 'ADD_RISK', payload: savedRisk });
    
    // Reset form
    setRiskName('');
    setRiskDescription('');
    dispatch({ type: 'RESET_CALCULATOR' });
  };

  const handleExportCSV = () => {
    if (!results) return;
    const risk = {
      id: 'temp',
      name: riskName || 'Riesgo Calculado',
      description: riskDescription,
      calculationMethod: calculationMethod!,
      calculationData,
      results,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    exportToCSV([risk]);
  };

  const handleExportJSON = () => {
    if (!results) return;
    const risk = {
      id: 'temp',
      name: riskName || 'Riesgo Calculado',
      description: riskDescription,
      calculationMethod: calculationMethod!,
      calculationData,
      results,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    exportToJSON([risk]);
  };

  const getRiskColorFunction = calculationMethod === 'qualitative' 
    ? getRiskColor 
    : getQuantitativeRiskColor;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto py-8">
        <div className="flex gap-8">
          {/* Left Column - Stepper and Content */}
          <div className="flex-1">
            {/* Stepper */}
            <Card className="mb-8">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  {steps.map((step, index) => (
                    <div key={step.id} className="flex items-center">
                      <div className="flex flex-col items-center">
                        <div className={`
                          w-10 h-10 rounded-full flex items-center justify-center border-2
                          ${currentStep >= step.id 
                            ? 'bg-blue-600 border-blue-600 text-white' 
                            : 'bg-white border-gray-300 text-gray-500'
                          }
                        `}>
                          {currentStep > step.id ? (
                            <CheckCircle className="w-6 h-6" />
                          ) : (
                            <span className="text-sm font-medium">{step.id + 1}</span>
                          )}
                        </div>
                        <div className="mt-2 text-center">
                          <p className="text-sm font-medium text-gray-900">{step.title}</p>
                          <p className="text-xs text-gray-500">{step.description}</p>
                        </div>
                      </div>
                      {index < steps.length - 1 && (
                        <div className={`
                          w-16 h-0.5 mx-4
                          ${currentStep > step.id ? 'bg-blue-600' : 'bg-gray-300'}
                        `} />
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Step Content */}
            <div className="space-y-6">
              {/* Step 1: Method Selection */}
              {currentStep === 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Seleccionar Método de Cálculo</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <RadioGroup
                      value={calculationMethod || ''}
                      onValueChange={(value) => handleMethodChange(value as 'qualitative' | 'quantitative')}
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="qualitative" id="qualitative" />
                        <Label htmlFor="qualitative" className="flex-1">
                          <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                            <h3 className="font-medium">Cálculo Cualitativo</h3>
                            <p className="text-sm text-gray-600 mt-1">
                              Basado en probabilidad e impacto usando escala 1-5. 
                              Ideal para evaluaciones rápidas y comparativas.
                            </p>
                          </div>
                        </Label>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="quantitative" id="quantitative" />
                        <Label htmlFor="quantitative" className="flex-1">
                          <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                            <h3 className="font-medium">Cálculo Cuantitativo</h3>
                            <p className="text-sm text-gray-600 mt-1">
                              Basado en valores monetarios (SLE, ALE). 
                              Proporciona estimaciones financieras precisas.
                            </p>
                          </div>
                        </Label>
                      </div>
                    </RadioGroup>

                    {calculationMethod && (
                      <div className="mt-6">
                        <Button onClick={handleNext} className="w-full">
                          Continuar
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Step 2: Form */}
              {currentStep === 1 && calculationMethod && (
                <div className="space-y-6">
                  {calculationMethod === 'qualitative' ? (
                    <QualitativeForm />
                  ) : (
                    <QuantitativeForm />
                  )}
                  
                  {results && (
                    <div className="flex gap-4">
                      <Button onClick={handlePrevious} variant="outline">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Anterior
                      </Button>
                      <Button onClick={handleNext} className="flex-1">
                        Ver Resultados
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  )}
                </div>
              )}

              {/* Step 3: Results */}
              {currentStep === 2 && results && (
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Resultados del Cálculo</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Risk Summary */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <h4 className="font-medium text-gray-900">Riesgo Inherente</h4>
                          <p className="text-2xl font-bold text-gray-900">
                            {calculationMethod === 'qualitative' 
                              ? `${results.inherentRisk}/25`
                              : `$${results.inherentRisk.toLocaleString()}`
                            }
                          </p>
                        </div>
                        
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <h4 className="font-medium text-gray-900">Riesgo Residual</h4>
                          <p className="text-2xl font-bold text-gray-900">
                            {calculationMethod === 'qualitative' 
                              ? `${results.residualRisk}/25`
                              : `$${results.residualRisk.toLocaleString()}`
                            }
                          </p>
                        </div>
                        
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <h4 className="font-medium text-gray-900">Nivel de Riesgo</h4>
                          <Badge 
                            className={`text-white mt-2 ${getRiskColorFunction(results.riskLevel)}`}
                          >
                            {results.riskLevel}
                          </Badge>
                        </div>
                      </div>

                      {/* Recommendations */}
                      <div>
                        <h4 className="font-medium text-gray-900 mb-3">Recomendaciones</h4>
                        <ul className="space-y-2">
                          {results.recommendations.map((recommendation, index) => (
                            <li key={index} className="flex items-start space-x-2">
                              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-gray-700">{recommendation}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Save and Export */}
                      <div className="border-t pt-6">
                        <h4 className="font-medium text-gray-900 mb-4">Guardar y Exportar</h4>
                        
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="riskName">Nombre del Riesgo *</Label>
                            <input
                              id="riskName"
                              type="text"
                              value={riskName}
                              onChange={(e) => setRiskName(e.target.value)}
                              placeholder="Ingresa un nombre para guardar este riesgo"
                              className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                          
                          <div>
                            <Label htmlFor="riskDescription">Descripción (opcional)</Label>
                            <textarea
                              id="riskDescription"
                              value={riskDescription}
                              onChange={(e) => setRiskDescription(e.target.value)}
                              placeholder="Descripción adicional del riesgo"
                              rows={3}
                              className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                        </div>

                        <div className="flex gap-4 mt-6">
                          <Button onClick={handlePrevious} variant="outline">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Anterior
                          </Button>
                          
                          <Button 
                            onClick={handleSaveToRegister} 
                            disabled={!riskName}
                            className="flex-1"
                          >
                            <Save className="w-4 h-4 mr-2" />
                            Guardar en Registro
                          </Button>
                          
                          <Button onClick={handleExportCSV} variant="outline">
                            <Download className="w-4 h-4 mr-2" />
                            CSV
                          </Button>
                          
                          <Button onClick={handleExportJSON} variant="outline">
                            <FileText className="w-4 h-4 mr-2" />
                            JSON
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Results Panel */}
          <ResultsPanel />
        </div>
      </div>
    </div>
  );
}
