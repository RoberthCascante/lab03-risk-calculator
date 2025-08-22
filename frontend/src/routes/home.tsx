import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shield, Calculator, Database, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';

export function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <Shield className="w-20 h-20 text-blue-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Calculadora de Riesgos de Ciberseguridad
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Herramienta profesional para evaluar y gestionar riesgos de ciberseguridad 
            utilizando métodos cualitativos y cuantitativos avanzados.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <Card>
            <CardHeader>
              <div className="flex items-center space-x-3">
                <Calculator className="w-8 h-8 text-blue-600" />
                <CardTitle>Cálculo Avanzado</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Métodos cualitativos y cuantitativos para evaluar riesgos con precisión. 
                Incluye cálculo de riesgo inherente vs residual.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center space-x-3">
                <TrendingUp className="w-8 h-8 text-green-600" />
                <CardTitle>Análisis Visual</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Matriz de calor 5×5 interactiva y visualización de resultados 
                con indicadores de color para fácil interpretación.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center space-x-3">
                <Database className="w-8 h-8 text-purple-600" />
                <CardTitle>Gestión de Registros</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Registro completo de riesgos con funcionalidades CRUD, 
                exportación a CSV/JSON e importación de datos.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center space-x-3">
                <AlertTriangle className="w-8 h-8 text-orange-600" />
                <CardTitle>Recomendaciones</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Recomendaciones automáticas basadas en estándares ISO 27005 
                y NIST 800-30 para mitigación de riesgos.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-8 h-8 text-green-600" />
                <CardTitle>Accesibilidad</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Interfaz accesible con navegación por teclado, 
                etiquetas ARIA y diseño responsive para todos los usuarios.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center space-x-3">
                <Shield className="w-8 h-8 text-blue-600" />
                <CardTitle>Seguridad</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Almacenamiento local seguro con persistencia de datos 
                y exportación para respaldos y auditorías.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              ¿Listo para comenzar?
            </h2>
            <p className="text-gray-600 mb-8">
              Comienza a evaluar riesgos de ciberseguridad de manera profesional 
              y eficiente con nuestra herramienta completa.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/calcular">
                <Button size="lg" className="w-full sm:w-auto">
                  <Calculator className="w-5 h-5 mr-2" />
                  Calcular Riesgo
                </Button>
              </Link>
              <Link to="/registro">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  <Database className="w-5 h-5 mr-2" />
                  Ver Registro
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-16 text-center text-gray-500">
          <p className="text-sm">
            Desarrollado con tecnologías modernas: React, TypeScript, NestJS, y MikroORM
          </p>
        </div>
      </div>
    </div>
  );
}
