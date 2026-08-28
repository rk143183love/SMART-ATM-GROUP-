import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const cards = [
  ['Total Employees', '40', 'Employee Master'],
  ['Active Clients', '02', 'Client Management'],
  ['Today Present', '36', 'Attendance'],
  ['Pending Actions', '04', 'Requires attention'],
];

function App() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">ATM GROUP</div>
        <div className="section-label">ADMIN CONTROL</div>
        <nav>
          {['Dashboard','Employees','Clients','Services','Attendance','Advance','Debit','Mess','Salary','Reports','Users & Roles','Activity Log','Settings'].map((item, i) => (
            <button className={`nav-item ${i === 0 ? 'active' : ''}`} key={item}>{item}</button>
          ))}
        </nav>
      </aside>
      <main className="content">
        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Business overview and operations control</p>
          </div>
          <div className="profile"><span className="dot" /> Super Admin</div>
        </header>
        <section className="kpis">
          {cards.map(([label, value, detail]) => (
            <article className="card kpi" key={label}>
              <span>{label}</span><strong>{value}</strong><small>{detail}</small>
            </article>
          ))}
        </section>
        <section className="grid">
          <article className="card chart-card">
            <h2>Attendance Overview</h2><p>Live monthly attendance trend</p>
            <div className="bars">{[45,72,55,82,68,91,64,78,86,70,94,76].map((h,i)=><i style={{height:`${h}%`}} key={i}/>)}</div>
          </article>
          <article className="card actions">
            <h2>Quick Actions</h2>
            {['Add Employee','Mark Attendance','Add Advance','Add Debit','Open Mess'].map(x=><button key={x}>{x}<b>›</b></button>)}
          </article>
        </section>
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
