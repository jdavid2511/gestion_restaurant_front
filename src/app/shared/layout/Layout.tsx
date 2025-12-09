import {LogOut, Table} from "lucide-react"
import {
    NavLink , Outlet,
} from "react-router-dom";
import './main.scss';
import {Toaster} from "sonner";

export default function Layout () {

  const handleLogout = () => {

  }

  return <>
    <div className="wrapper-main">
      <div className="aside-main">
        <div className="aside-header">
          <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-[#19949E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z"/>
            </svg>
          </div>
          <div className="description-aside">
            <span>Bienvenido a</span>
            <span>Gestor de Reservas</span>
          </div>
        </div>
        <div className="aside-body">
            <NavLink
                to="/tables"
                className={({ isActive }) => `module ${isActive ? "module-active" : ""}`}>
                <Table className="icon w-4 h-4" />
                <span>Mesas</span>
            </NavLink>
            <NavLink
                to="/reservations"
                className={({ isActive }) => `module ${isActive ? "module-active" : ""}`}>
                <Table className="icon w-4 h-4" />
                <span>Reservas</span>
            </NavLink>
            <NavLink
                to="/customers"
                className={({ isActive }) => `module ${isActive ? "module-active" : ""}`}>
                <Table className="icon w-4 h-4" />
                <span>Clientes</span>
            </NavLink>

        </div>
        <div className="aside-footer">
          <div className="option-aside" onClick={handleLogout}>
            <LogOut className=" w-4 h-4 "/>
            <span>Cerrar sesión</span>
          </div>
          <span className="text-footer">© 2025 Reservas</span>
        </div>
      </div>
      <div className="content-main"> <Outlet/></div>
      <Toaster richColors closeButton position="top-right" />
    </div>
  </>;
}