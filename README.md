# Calculadora de Riesgos de Ciberseguridad

Una aplicación web completa para evaluar y gestionar riesgos de ciberseguridad utilizando métodos cualitativos y cuantitativos avanzados.

## 🚀 Características

### Cálculo de Riesgos
- **Método Cualitativo**: Basado en probabilidad e impacto (escala 1-5)
- **Método Cuantitativo**: Basado en valores monetarios (SLE, ALE)
- **Riesgo Inherente vs Residual**: Comparación pre y post controles
- **Matriz de Calor 5×5**: Visualización interactiva para método cualitativo

### Gestión de Registros
- **CRUD Completo**: Crear, leer, actualizar y eliminar riesgos
- **Filtros Avanzados**: Por método, nivel de riesgo y búsqueda textual
- **Exportación**: CSV y JSON con cabeceras en español
- **Importación**: JSON con validación y confirmación

### Interfaz de Usuario
- **Stepper de 3 Pasos**: Datos → Cálculo → Resultados
- **Panel de Resumen**: Tiempo real con vista previa de resultados
- **Diseño Responsive**: Optimizado para desktop y móvil
- **Accesibilidad**: Navegación por teclado y etiquetas ARIA

### Tecnologías
- **Frontend**: React 18 + TypeScript + Vite + Tailwind CSS + ShadCN UI
- **Backend**: NestJS + TypeScript + MikroORM + SQLite
- **Estado**: React Context + useReducer
- **Persistencia**: localStorage con fallback a exportación

## 🛠️ Instalación

### Prerrequisitos
- Node.js 18+ 
- npm o yarn

### Instalación Completa

1. **Clonar el repositorio**
```bash
git clone <repository-url>
cd cybersecurity-risk-calculator
```

2. **Instalar dependencias**
```bash
npm run install:all
```

3. **Configurar variables de entorno**
```bash
# Backend
cp backend/env.example backend/.env
# Editar backend/.env según sea necesario
```

4. **Ejecutar en desarrollo**
```bash
npm run dev
```

La aplicación estará disponible en:
- Frontend: http://localhost:5173
- Backend: http://localhost:3001

## 📁 Estructura del Proyecto

```
├── backend/                 # API NestJS
│   ├── src/
│   │   ├── core/           # Filtros y middleware globales
│   │   ├── risk/           # Módulo de riesgos
│   │   │   ├── entities/   # Entidades MikroORM
│   │   │   ├── models/     # DTOs y tipos
│   │   │   ├── risk.controller.ts
│   │   │   ├── risk.service.ts
│   │   │   └── risk.module.ts
│   │   └── main.ts
│   └── test/               # Tests e2e
├── frontend/               # Aplicación React
│   ├── src/
│   │   ├── components/     # Componentes UI
│   │   ├── context/        # Contexto de estado
│   │   ├── features/       # Funcionalidades principales
│   │   ├── lib/           # Utilidades y lógica de negocio
│   │   ├── routes/        # Páginas de la aplicación
│   │   └── styles/        # Estilos globales
│   └── index.html
└── package.json           # Scripts del workspace
```

## 🔧 Uso

### Cálculo de Riesgos

1. **Navegar a "Calcular Riesgo"**
2. **Seleccionar método** (Cualitativo o Cuantitativo)
3. **Ingresar datos** según el método seleccionado
4. **Revisar resultados** en el panel derecho
5. **Guardar en registro** o exportar

### Gestión de Registros

1. **Navegar a "Registro de Riesgos"**
2. **Filtrar y buscar** riesgos existentes
3. **Ver detalles** haciendo clic en el ícono de ojo
4. **Exportar** en CSV o JSON
5. **Importar** archivos JSON existentes

## 🧮 Fórmulas de Cálculo

### Método Cualitativo
```
Riesgo Inherente = Probabilidad × Impacto
Riesgo Residual = Riesgo Inherente × (1 - Efectividad de Controles)
```

### Método Cuantitativo
```
SLE = Valor del Activo × Factor de Exposición
ALE = SLE × ARO (Tasa Anual de Ocurrencia)
SLE Residual = SLE × (1 - Efectividad de Controles)
ALE Residual = SLE Residual × ARO × (1 - Capacidad de Detección × 0.5)
```

### Niveles de Riesgo
- **Bajo**: 1-5 (cualitativo) / ≤$10,000 (cuantitativo)
- **Medio**: 6-10 (cualitativo) / ≤$50,000 (cuantitativo)
- **Alto**: 11-15 (cualitativo) / ≤$100,000 (cuantitativo)
- **Crítico**: 16-25 (cualitativo) / >$100,000 (cuantitativo)

## 🧪 Testing

### Backend
```bash
cd backend
npm run test          # Tests unitarios
npm run test:e2e      # Tests end-to-end
```

### Frontend
```bash
cd frontend
npm run test          # Tests con Vitest
```

## 🚀 Despliegue

### Backend (Producción)
```bash
cd backend
npm run build
npm run start:prod
```

### Frontend (Producción)
```bash
cd frontend
npm run build
# Servir archivos de dist/
```

## 📝 API Endpoints

### Riesgos
- `GET /risks` - Listar todos los riesgos
- `GET /risks/:id` - Obtener riesgo específico
- `POST /risks` - Crear nuevo riesgo
- `PATCH /risks/:id` - Actualizar riesgo
- `DELETE /risks/:id` - Eliminar riesgo
- `GET /risks/admin/test` - Endpoint de prueba

## 🎨 Personalización

### Colores de Riesgo
Los colores se pueden personalizar en:
- `frontend/src/lib/risk-qualitative.ts`
- `frontend/src/lib/risk-quantitative.ts`

### Estilos
Los estilos se basan en Tailwind CSS y se pueden modificar en:
- `frontend/tailwind.config.ts`
- `frontend/src/styles/globals.css`

## 🤝 Contribución

1. Fork el proyecto
2. Crear una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🆘 Soporte

Para soporte técnico o preguntas:
- Crear un issue en el repositorio
- Revisar la documentación de las tecnologías utilizadas

## 🔄 Roadmap

- [ ] Autenticación de usuarios
- [ ] Roles y permisos
- [ ] Reportes avanzados
- [ ] Integración con SIEM
- [ ] API REST completa
- [ ] Dockerización
- [ ] Tests de integración
- [ ] Documentación API con Swagger
