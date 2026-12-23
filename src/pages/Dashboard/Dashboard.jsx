import { useState } from "react";
import "./Dashboard.css";

const stats = [
  { label: "Projectos", value: "12" },
  { label: "Tareas", value: "5" },
  { label: "Mensajes", value: "3" },
  { label: "Horas", value: "28" },
];

const rows = [
  { name: "Portfolio UI", status: "En progreso", updated: "Hoy" },
  { name: "API", status: "Done", updated: "Ayer" },
  { name: "Database Schema", status: "Pendiente", updated: "3 dias atras" },
];

const Dashboard = () => {
  const [section, setSection] = useState("Overview");

  return (
    <div className="dash-page">
      <aside className="dash-sidebar">
        <div className="dash-brand">PANEL</div>
        <nav className="dash-nav">
          {["Overview", "Projects", "Settings"].map((item) => (
            <button key={item} type="button" className={section === item ? "dash-nav-item active" : "dash-nav-item"}
             onClick={() => setSection(item)} >{item}</button>
          ))}
        </nav>
      </aside>

      <div className="dash-main">
        <header className="dash-header">
          <h1>{section}</h1>
          <span className="dash-user">alexis</span>
        </header>

        <section className="dash-stats">
          {stats.map((stat) => (
            <div className="dash-card" key={stat.label}>
              <span className="dash-card-label">{stat.label}</span>
              <strong className="dash-card-value">{stat.value}</strong>
            </div>
          ))}
        </section>

        <section className="dash-table-wrap">
          <table className="dash-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Estado</th>
                <th>Actualización</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.name}>
                  <td>{row.name}</td>
                  <td>{row.status}</td>
                  <td>{row.updated}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;