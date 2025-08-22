import React, { useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Edit, Trash2, Eye, Search } from 'lucide-react';
import { RiskRecord } from '@/lib/storage';
import { getRiskColor } from '@/lib/risk-qualitative';
import { getRiskColor as getQuantitativeRiskColor } from '@/lib/risk-quantitative';

interface RegisterTableProps {
  risks: RiskRecord[];
  onEdit: (risk: RiskRecord) => void;
  onDelete: (id: string) => void;
  onView: (risk: RiskRecord) => void;
}

export function RegisterTable({ risks, onEdit, onDelete, onView }: RegisterTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterMethod, setFilterMethod] = useState<'all' | 'qualitative' | 'quantitative'>('all');
  const [filterLevel, setFilterLevel] = useState<'all' | 'Bajo' | 'Medio' | 'Alto' | 'Crítico'>('all');

  const filteredRisks = risks.filter(risk => {
    const matchesSearch = risk.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (risk.description && risk.description.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesMethod = filterMethod === 'all' || risk.calculationMethod === filterMethod;
    const matchesLevel = filterLevel === 'all' || risk.results.riskLevel === filterLevel;
    
    return matchesSearch && matchesMethod && matchesLevel;
  });

  const getRiskColorFunction = (calculationMethod: string, riskLevel: string) => {
    return calculationMethod === 'qualitative' 
      ? getRiskColor(riskLevel as any)
      : getQuantitativeRiskColor(riskLevel as any);
  };

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Buscar por nombre o descripción..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <select
          value={filterMethod}
          onChange={(e) => setFilterMethod(e.target.value as any)}
          className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">Todos los métodos</option>
          <option value="qualitative">Cualitativo</option>
          <option value="quantitative">Cuantitativo</option>
        </select>
        
        <select
          value={filterLevel}
          onChange={(e) => setFilterLevel(e.target.value as any)}
          className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">Todos los niveles</option>
          <option value="Bajo">Bajo</option>
          <option value="Medio">Medio</option>
          <option value="Alto">Alto</option>
          <option value="Crítico">Crítico</option>
        </select>
      </div>

      {/* Results count */}
      <div className="text-sm text-gray-600">
        Mostrando {filteredRisks.length} de {risks.length} riesgos
      </div>

      {/* Table */}
      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nombre</TableHead>
              <TableHead>Método</TableHead>
              <TableHead>Riesgo Inherente</TableHead>
              <TableHead>Riesgo Residual</TableHead>
              <TableHead>Nivel</TableHead>
              <TableHead>Fecha</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredRisks.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                  No se encontraron riesgos que coincidan con los filtros
                </TableCell>
              </TableRow>
            ) : (
              filteredRisks.map((risk) => (
                <TableRow key={risk.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium text-gray-900">{risk.name}</div>
                      {risk.description && (
                        <div className="text-sm text-gray-500 truncate max-w-xs">
                          {risk.description}
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">
                      {risk.calculationMethod === 'qualitative' ? 'Cualitativo' : 'Cuantitativo'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className="font-medium">
                      {risk.calculationMethod === 'qualitative' 
                        ? `${risk.results.inherentRisk}/25`
                        : `$${risk.results.inherentRisk.toLocaleString()}`
                      }
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="font-medium">
                      {risk.calculationMethod === 'qualitative' 
                        ? `${risk.results.residualRisk}/25`
                        : `$${risk.results.residualRisk.toLocaleString()}`
                      }
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      className={`text-white ${getRiskColorFunction(risk.calculationMethod, risk.results.riskLevel)}`}
                    >
                      {risk.results.riskLevel}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm text-gray-500">
                      {new Date(risk.createdAt).toLocaleDateString('es-ES')}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onView(risk)}
                        title="Ver detalles"
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onEdit(risk)}
                        title="Editar"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDelete(risk.id)}
                        title="Eliminar"
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
