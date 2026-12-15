import { Outlet } from "react-router-dom";
import Navbar from "../components/NavBar";
import "../styles/roteamento.css";

export default function MainLayout() {
  return (
    <div className="rt-layout">
      <Navbar />

      <main className="rt-main">
        <Outlet />
      </main>

      <footer className="rt-footer">
        <p>ProductSystem — 2026</p>
      </footer>
    </div>
  );
}
