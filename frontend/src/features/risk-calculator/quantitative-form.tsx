import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { calculateQuantitativeRisk } from '@/lib/risk-quantitative';
import { useRiskContext } from '@/context/use-risk-context';

const quantitativeSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido'),
  description: z.string().optional(),
  assetValue: z.number().min(0, 'El valor del activo debe ser mayor a 0'),
  exposureFactor: z.number().min(0).max(1, 'El factor de exposición debe estar entre 0 y 1'),
  aro: z.number().min(0, 'El ARO debe ser mayor a 0'),
  controlEffectiveness: z.number().min(0).max(1).optional(),
  detectionResponse: z.number().min(0).max(1).optional(),
});

type QuantitativeFormData = z.infer<typeof quantitativeSchema>;

export function QuantitativeForm() {
  const { dispatch } = useRiskContext();
  
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<QuantitativeFormData>({
    resolver: zodResolver(quantitativeSchema),
    defaultValues: {
      assetValue: 0,
      exposureFactor: 0,
      aro: 0,
      controlEffectiveness: 0,
      detectionResponse: 0,
    },
  });

  const watchedValues = watch();

  const onSubmit = (data: QuantitativeFormData) => {
    const results = calculateQuantitativeRisk({
      assetValue: data.assetValue,
      exposureFactor: data.exposureFactor,
      aro: data.aro,
      controlEffectiveness: data.controlEffectiveness || 0,
      detectionResponse: data.detectionResponse || 0,
    });

    dispatch({ type: 'SET_CALCULATION_DATA', payload: data });
    dispatch({ type: 'SET_RESULTS', payload: results });
    dispatch({ type: 'SET_CURRENT_STEP', payload: 2 });
  };

  // Calculate preview values
  const sle = (watchedValues.assetValue || 0) * (watchedValues.exposureFactor || 0);
  const ale = sle * (watchedValues.aro || 0);
  const residualSLE = sle * (1 - (watchedValues.controlEffectiveness || 0));
  const residualALE = residualSLE * (watchedValues.aro || 0) * (1 - (watchedValues.detectionResponse || 0) * 0.5);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Cálculo Cuantitativo</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Nombre del Riesgo *</Label>
              <Input
                id="name"
                {...register('name', { valueAsNumber: false })}
                placeholder="Ej: Pérdida de datos por ransomware"
                className={errors.name ? 'border-red-500' : ''}
              />
              {errors.name && (
                <p className="text-sm text-red-600 mt-1">{errors.name.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="description">Descripción (opcional)</Label>
              <Input
                id="description"
                {...register('description')}
                placeholder="Descripción detallada del riesgo"
              />
            </div>
          </div>

          {/* Asset Value */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="assetValue">Valor del Activo ($) *</Label>
              <Input
                id="assetValue"
                type="number"
                {...register('assetValue', { valueAsNumber: true })}
                placeholder="100000"
                className={errors.assetValue ? 'border-red-500' : ''}
              />
              {errors.assetValue && (
                <p className="text-sm text-red-600 mt-1">{errors.assetValue.message}</p>
              )}
            </div>
          </div>

          {/* Exposure Factor */}
          <div className="space-y-4">
            <div>
              <Label>Factor de Exposición *</Label>
              <div className="mt-2">
                <Slider
                  value={[Math.round((watchedValues.exposureFactor || 0) * 100)]}
                  onValueChange={([value]) => setValue('exposureFactor', value / 100)}
                  max={100}
                  min={0}
                  step={5}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-600 mt-1">
                  <span>0% - Sin pérdida</span>
                  <span>100% - Pérdida total</span>
                </div>
                <p className="text-sm font-medium mt-2">
                  Factor: {Math.round((watchedValues.exposureFactor || 0) * 100)}%
                </p>
              </div>
            </div>
          </div>

          {/* ARO */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="aro">Tasa Anual de Ocurrencia (ARO) *</Label>
              <Input
                id="aro"
                type="number"
                step="0.1"
                {...register('aro', { valueAsNumber: true })}
                placeholder="2.5"
                className={errors.aro ? 'border-red-500' : ''}
              />
              {errors.aro && (
                <p className="text-sm text-red-600 mt-1">{errors.aro.message}</p>
              )}
              <p className="text-xs text-gray-600 mt-1">
                Número de veces que se espera que ocurra el evento en un año
              </p>
            </div>
          </div>

          {/* Control Effectiveness */}
          <div className="space-y-4">
            <div>
              <Label>Efectividad de Controles (opcional)</Label>
              <div className="mt-2">
                <Slider
                  value={[Math.round((watchedValues.controlEffectiveness || 0) * 100)]}
                  onValueChange={([value]) => setValue('controlEffectiveness', value / 100)}
                  max={100}
                  min={0}
                  step={5}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-600 mt-1">
                  <span>0% - Sin controles</span>
                  <span>100% - Controles perfectos</span>
                </div>
                <p className="text-sm font-medium mt-2">
                  Efectividad: {Math.round((watchedValues.controlEffectiveness || 0) * 100)}%
                </p>
              </div>
            </div>
          </div>

          {/* Detection and Response */}
          <div className="space-y-4">
            <div>
              <Label>Capacidad de Detección y Respuesta (opcional)</Label>
              <div className="mt-2">
                <Slider
                  value={[Math.round((watchedValues.detectionResponse || 0) * 100)]}
                  onValueChange={([value]) => setValue('detectionResponse', value / 100)}
                  max={100}
                  min={0}
                  step={5}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-600 mt-1">
                  <span>0% - Sin detección</span>
                  <span>100% - Detección perfecta</span>
                </div>
                <p className="text-sm font-medium mt-2">
                  Capacidad: {Math.round((watchedValues.detectionResponse || 0) * 100)}%
                </p>
              </div>
            </div>
          </div>

          {/* Preview */}
          {(watchedValues.assetValue || 0) > 0 && (watchedValues.exposureFactor || 0) > 0 && (watchedValues.aro || 0) > 0 && (
            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-2">Vista Previa</h4>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>SLE (Single Loss Expectancy):</span>
                  <span className="font-medium">${Math.round(sle).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>ALE (Annual Loss Expectancy):</span>
                  <span className="font-medium">${Math.round(ale).toLocaleString()}</span>
                </div>
                {(watchedValues.controlEffectiveness || 0) > 0 && (
                  <>
                    <div className="flex justify-between">
                      <span>SLE Residual:</span>
                      <span className="font-medium">${Math.round(residualSLE).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>ALE Residual:</span>
                      <span className="font-medium">${Math.round(residualALE).toLocaleString()}</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          <Button type="submit" className="w-full">
            Calcular Riesgo
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
