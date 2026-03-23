import React from 'react'
import { Routes, Route, Navigate } from "react-router-dom";
import Mainpage from './Mainpage/Mainpage'
import Auth from './Auth/Auth';

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/auth" replace />} />
      <Route path="/auth" element={<Auth />} />
      <Route path="/*" element={<Mainpage />} />
    </Routes>
  );
};

export default App;


