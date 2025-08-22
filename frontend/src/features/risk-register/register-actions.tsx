import React, { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Download, Upload, Trash2, FileText } from 'lucide-react';
import { RiskRecord } from '@/lib/storage';
import { exportToCSV, exportToJSON, importFromJSON } from '@/lib/exporters';

interface RegisterActionsProps {
  risks: RiskRecord[];
  onImport: (risks: RiskRecord[]) => void;
  onClear: () => void;
}

export function RegisterActions({ risks, onImport, onClear }: RegisterActionsProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExportCSV = () => {
    exportToCSV(risks);
  };

  const handleExportJSON = () => {
    exportToJSON(risks);
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const importedRisks = await importFromJSON(file);
      
      if (window.confirm(`¿Importar ${importedRisks.length} riesgos? Esto agregará los riesgos al registro existente.`)) {
        onImport(importedRisks);
        alert(`${importedRisks.length} riesgos importados exitosamente.`);
      }
    } catch (error) {
      alert(`Error al importar: ${error instanceof Error ? error.message : 'Error desconocido'}`);
    }

    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleClearAll = () => {
    if (window.confirm('¿Estás seguro de que quieres eliminar todos los riesgos? Esta acción no se puede deshacer.')) {
      onClear();
    }
  };

  return (
    <div className="flex flex-wrap gap-4">
      <Button onClick={handleExportCSV} variant="outline">
        <Download className="w-4 h-4 mr-2" />
        Exportar CSV
      </Button>
      
      <Button onClick={handleExportJSON} variant="outline">
        <FileText className="w-4 h-4 mr-2" />
        Exportar JSON
      </Button>
      
      <Button onClick={handleImportClick} variant="outline">
        <Upload className="w-4 h-4 mr-2" />
        Importar JSON
      </Button>
      
      {risks.length > 0 && (
        <Button onClick={handleClearAll} variant="destructive">
          <Trash2 className="w-4 h-4 mr-2" />
          Limpiar Todo
        </Button>
      )}
      
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
}
