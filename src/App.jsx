import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './MainLayout';
import Home from './Home';
import QuienesSomos from './QuienesSomos';
import Productos from './Productos';
import ProductoDetalle from './ProductoDetalle';
import Contacto from './Contacto';

const App = () => {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quienes-somos" element={<QuienesSomos />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/producto/:id" element={<ProductoDetalle />} />
          <Route path="/contacto" element={<Contacto />} />
        </Routes>
      </MainLayout>
    </Router>
  );
};

export default App;
