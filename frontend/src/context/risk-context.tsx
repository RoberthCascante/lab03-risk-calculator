import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { RiskRecord } from '@/lib/storage';

export interface RiskState {
  risks: RiskRecord[];
  currentRisk: RiskRecord | null;
  calculationMethod: 'qualitative' | 'quantitative' | null;
  calculationData: Record<string, any>;
  results: {
    inherentRisk: number;
    residualRisk: number;
    riskRating: string;
    riskLevel: 'Bajo' | 'Medio' | 'Alto' | 'Crítico';
    recommendations: string[];
  } | null;
  currentStep: number;
}

type RiskAction =
  | { type: 'SET_RISKS'; payload: RiskRecord[] }
  | { type: 'ADD_RISK'; payload: RiskRecord }
  | { type: 'UPDATE_RISK'; payload: RiskRecord }
  | { type: 'DELETE_RISK'; payload: string }
  | { type: 'SET_CURRENT_RISK'; payload: RiskRecord | null }
  | { type: 'SET_CALCULATION_METHOD'; payload: 'qualitative' | 'quantitative' }
  | { type: 'SET_CALCULATION_DATA'; payload: Record<string, any> }
  | { type: 'SET_RESULTS'; payload: RiskState['results'] }
  | { type: 'SET_CURRENT_STEP'; payload: number }
  | { type: 'RESET_CALCULATOR' };

const initialState: RiskState = {
  risks: [],
  currentRisk: null,
  calculationMethod: null,
  calculationData: {},
  results: null,
  currentStep: 0,
};

function riskReducer(state: RiskState, action: RiskAction): RiskState {
  switch (action.type) {
    case 'SET_RISKS':
      return { ...state, risks: action.payload };
    
    case 'ADD_RISK':
      return { ...state, risks: [action.payload, ...state.risks] };
    
    case 'UPDATE_RISK':
      return {
        ...state,
        risks: state.risks.map(risk => 
          risk.id === action.payload.id ? action.payload : risk
        ),
      };
    
    case 'DELETE_RISK':
      return {
        ...state,
        risks: state.risks.filter(risk => risk.id !== action.payload),
      };
    
    case 'SET_CURRENT_RISK':
      return { ...state, currentRisk: action.payload };
    
    case 'SET_CALCULATION_METHOD':
      return { ...state, calculationMethod: action.payload };
    
    case 'SET_CALCULATION_DATA':
      return { ...state, calculationData: action.payload };
    
    case 'SET_RESULTS':
      return { ...state, results: action.payload };
    
    case 'SET_CURRENT_STEP':
      return { ...state, currentStep: action.payload };
    
    case 'RESET_CALCULATOR':
      return {
        ...state,
        calculationMethod: null,
        calculationData: {},
        results: null,
        currentStep: 0,
      };
    
    default:
      return state;
  }
}

interface RiskContextType {
  state: RiskState;
  dispatch: React.Dispatch<RiskAction>;
}

const RiskContext = createContext<RiskContextType | undefined>(undefined);

export function RiskProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(riskReducer, initialState);

  return (
    <RiskContext.Provider value={{ state, dispatch }}>
      {children}
    </RiskContext.Provider>
  );
}

export function useRiskContext() {
  const context = useContext(RiskContext);
  if (context === undefined) {
    throw new Error('useRiskContext must be used within a RiskProvider');
  }
  return context;
}
