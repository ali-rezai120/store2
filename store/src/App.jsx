import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./components/template/Home";
import LoginPage from "./components/module/LoginPage";
import DashbordPage from "./components/module/DashbordPage";

function App() {
  return (
      <Routes>
        <Route path="/" element={<Navigate to="/store" replace />} />
        <Route path="/store" element={<Home />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashbord" element={<DashbordPage />} />
      </Routes>
  );
}

export default App;
