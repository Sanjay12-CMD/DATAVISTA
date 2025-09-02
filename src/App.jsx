// App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Dashboard from "./pages/Dashboard";
import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";
import FileUpload from "./components/Upload/FileUpload";
import AnalyzePage from "./pages/AnalyzePage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="upload" element={<FileUpload />} />
        <Route path="analyze" element={<AnalyzePage />} />
      </Route>
    </Routes>
  );
}

export default App;
