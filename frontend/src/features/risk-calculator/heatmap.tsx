import React from 'react';
import { cn } from '@/lib/utils';

interface HeatmapProps {
  likelihood: number;
  impact: number;
  className?: string;
}

export function Heatmap({ likelihood, impact, className }: HeatmapProps) {
  const getCellColor = (likelihoodValue: number, impactValue: number) => {
    const score = likelihoodValue * impactValue;
    
    if (score <= 5) return 'bg-green-600';
    if (score <= 10) return 'bg-yellow-500';
    if (score <= 15) return 'bg-orange-500';
    return 'bg-red-600';
  };

  const getCellOpacity = (likelihoodValue: number, impactValue: number) => {
    if (likelihoodValue === likelihood && impactValue === impact) {
      return 'opacity-100 ring-2 ring-blue-600 ring-offset-2';
    }
    return 'opacity-60';
  };

  const likelihoodLabels = ['Muy Baja', 'Baja', 'Media', 'Alta', 'Muy Alta'];
  const impactLabels = ['Muy Bajo', 'Bajo', 'Medio', 'Alto', 'Muy Alto'];

  return (
    <div className={cn('space-y-4', className)}>
      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Matriz de Riesgo 5×5
        </h3>
        <p className="text-sm text-gray-600">
          Probabilidad: {likelihoodLabels[likelihood - 1]} | Impacto: {impactLabels[impact - 1]}
        </p>
      </div>
      
      <div className="grid grid-cols-7 gap-1 text-xs">
        {/* Header row with impact labels */}
        <div className="col-span-1"></div>
        {impactLabels.map((label, index) => (
          <div key={index} className="text-center font-medium text-gray-700 p-1">
            {label}
          </div>
        ))}
        
        {/* Matrix rows */}
        {[5, 4, 3, 2, 1].map((likelihoodValue) => (
          <React.Fragment key={likelihoodValue}>
            {/* Likelihood label */}
            <div className="text-center font-medium text-gray-700 p-1 flex items-center justify-center">
              {likelihoodLabels[likelihoodValue - 1]}
            </div>
            
            {/* Matrix cells */}
            {[1, 2, 3, 4, 5].map((impactValue) => {
              const score = likelihoodValue * impactValue;
              const isCurrent = likelihoodValue === likelihood && impactValue === impact;
              
              return (
                <div
                  key={`${likelihoodValue}-${impactValue}`}
                  className={cn(
                    'aspect-square rounded border border-gray-300 flex items-center justify-center text-white font-bold transition-all',
                    getCellColor(likelihoodValue, impactValue),
                    getCellOpacity(likelihoodValue, impactValue)
                  )}
                  aria-label={`Probabilidad ${likelihoodValue}, Impacto ${impactValue}, Riesgo ${score}`}
                  role="gridcell"
                >
                  {score}
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>
      
      {/* Legend */}
      <div className="flex flex-wrap gap-4 justify-center text-xs">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-green-600 rounded"></div>
          <span>Bajo (1-5)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-yellow-500 rounded"></div>
          <span>Medio (6-10)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-orange-500 rounded"></div>
          <span>Alto (11-15)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-red-600 rounded"></div>
          <span>Crítico (16-25)</span>
        </div>
      </div>
    </div>
  );
}
