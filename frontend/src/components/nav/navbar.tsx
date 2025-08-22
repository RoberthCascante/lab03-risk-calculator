import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Shield, Calculator, Database } from 'lucide-react';

export function Navbar() {
  const location = useLocation();

  return (
    <nav className="border-b bg-white">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link to="/" className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">
                Calculadora de Riesgos
              </span>
            </Link>
          </div>
          
          <div className="flex items-center space-x-4">
            <Link to="/calcular">
              <Button 
                variant={location.pathname === '/calcular' ? 'default' : 'outline'}
                className="flex items-center space-x-2"
              >
                <Calculator className="h-4 w-4" />
                <span>Calcular Riesgo</span>
              </Button>
            </Link>
            
            <Link to="/registro">
              <Button 
                variant={location.pathname === '/registro' ? 'default' : 'outline'}
                className="flex items-center space-x-2"
              >
                <Database className="h-4 w-4" />
                <span>Registro de Riesgos</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
