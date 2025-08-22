import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from '@/components/nav';
import { HomePage } from '@/routes/home';
import { CalcularPage } from '@/routes/calcular';
import { RegistroPage } from '@/routes/registro';
import { RiskProvider } from '@/context/risk-context';

function App() {
  return (
    <RiskProvider>
      <Router>
        <div className="min-h-screen bg-white">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/calcular" element={<CalcularPage />} />
              <Route path="/registro" element={<RegistroPage />} />
            </Routes>
          </main>
        </div>
      </Router>
    </RiskProvider>
  );
}

export default App;
