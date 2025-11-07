import { Routes, Route, Navigate } from "react-router-dom";
import ListPage from "./pages/ListPage";
import DetailPage from "./pages/DetailPage";
import "./App.css"
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<ListPage />} />
      <Route path="/detail/:id" element={<DetailPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
