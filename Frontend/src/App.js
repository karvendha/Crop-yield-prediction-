
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Register from './pages/Register';
import Login from './pages/Login';
import PredictForm from './pages/PredictForm';
import ResultPage from './pages/ResultPage';
import CropDetailPage from "./pages/CropDetailPage";

function PrivateRoute({ children }) {
  const username = localStorage.getItem("username");
  return username ? children : <Navigate to="/login" replace />;
}


function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* <Route path="/predict" element={<PredictForm />} /> */}
        <Route path="/predict" element={<PrivateRoute><PredictForm /></PrivateRoute>} />

        {/* <Route path="/result" element={<ResultPage />} /> */}
        <Route path="/result" element={<PrivateRoute><ResultPage /></PrivateRoute>} />

        {/* <Route path="/crop/:cropName" element={<CropDetailPage />} /> */}
        <Route path="/crop/:cropName" element={<PrivateRoute><CropDetailPage /></PrivateRoute>} />


      </Routes>
    </BrowserRouter>
  );
}

export default App;
