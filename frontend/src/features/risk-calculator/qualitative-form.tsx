import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { calculateQualitativeRisk } from '@/lib/risk-qualitative';
import { useRiskContext } from '@/context/use-risk-context';

const qualitativeSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido'),
  description: z.string().optional(),
  likelihood: z.number().min(1).max(5),
  impact: z.number().min(1).max(5),
  controlEffectiveness: z.number().min(0).max(1).optional(),
});

type QualitativeFormData = z.infer<typeof qualitativeSchema>;

export function QualitativeForm() {
  const { dispatch } = useRiskContext();
  
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<QualitativeFormData>({
    resolver: zodResolver(qualitativeSchema),
    defaultValues: {
      likelihood: 1,
      impact: 1,
      controlEffectiveness: 0,
    },
  });

  const watchedValues = watch();

  const onSubmit = (data: QualitativeFormData) => {
    const results = calculateQualitativeRisk({
      likelihood: data.likelihood,
      impact: data.impact,
      controlEffectiveness: data.controlEffectiveness || 0,
    });

    dispatch({ type: 'SET_CALCULATION_DATA', payload: data });
    dispatch({ type: 'SET_RESULTS', payload: results });
    dispatch({ type: 'SET_CURRENT_STEP', payload: 2 });
  };

  const likelihoodLabels = ['Muy Baja', 'Baja', 'Media', 'Alta', 'Muy Alta'];
  const impactLabels = ['Muy Bajo', 'Bajo', 'Medio', 'Alto', 'Muy Alto'];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Cálculo Cualitativo</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Nombre del Riesgo *</Label>
              <Input
                id="name"
                {...register('name')}
                placeholder="Ej: Ataque de phishing a empleados"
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

          {/* Likelihood */}
          <div className="space-y-4">
            <div>
              <Label>Probabilidad de Ocurrencia</Label>
              <div className="mt-2">
                <Slider
                  value={[watchedValues.likelihood || 1]}
                  onValueChange={([value]) => setValue('likelihood', value)}
                  max={5}
                  min={1}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-600 mt-1">
                  <span>1 - Muy Baja</span>
                  <span>5 - Muy Alta</span>
                </div>
                <p className="text-sm font-medium mt-2">
                  Valor seleccionado: {watchedValues.likelihood || 1} ({likelihoodLabels[(watchedValues.likelihood || 1) - 1]})
                </p>
              </div>
            </div>
          </div>

          {/* Impact */}
          <div className="space-y-4">
            <div>
              <Label>Impacto del Riesgo</Label>
              <div className="mt-2">
                <Slider
                  value={[watchedValues.impact || 1]}
                  onValueChange={([value]) => setValue('impact', value)}
                  max={5}
                  min={1}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-600 mt-1">
                  <span>1 - Muy Bajo</span>
                  <span>5 - Muy Alto</span>
                </div>
                <p className="text-sm font-medium mt-2">
                  Valor seleccionado: {watchedValues.impact || 1} ({impactLabels[(watchedValues.impact || 1) - 1]})
                </p>
              </div>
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

          {/* Preview */}
          {(watchedValues.likelihood || 1) > 0 && (watchedValues.impact || 1) > 0 && (
            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-2">Vista Previa</h4>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>Riesgo Inherente:</span>
                  <span className="font-medium">{(watchedValues.likelihood || 1) * (watchedValues.impact || 1)}/25</span>
                </div>
                {(watchedValues.controlEffectiveness || 0) > 0 && (
                  <div className="flex justify-between">
                    <span>Riesgo Residual:</span>
                    <span className="font-medium">
                      {Math.max(1, Math.round((watchedValues.likelihood || 1) * (watchedValues.impact || 1) * (1 - (watchedValues.controlEffectiveness || 0))))}/25
                    </span>
                  </div>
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
