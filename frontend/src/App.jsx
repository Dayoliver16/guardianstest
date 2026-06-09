import React from "react";
import { BrowserRouter, Router, Route, Routes } from 'react-router-dom';

import Menu from './components/Menu';
import Rodape from './components/Rodape';
import Home from './pages/Home';

function App() {
  return (
    <BrowserRouter>
      <Menu />
      
      <Routes>
        <Route path="/" element={<Home />}></Route>
      </Routes>

      <Rodape />
    </BrowserRouter>
  )
}

export default App;
