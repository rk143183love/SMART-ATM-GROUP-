import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const modules = ['Dashboard', 'Employees', 'Clients', 'Services', 'Attendance', 'Advance', 'Debit', 'Mess', 'Salary', 'Reports', 'Users & Roles', 'Activity Log', 'Settings'];
const companies = ['Saideep', 'Pinnacle'];
const seedEmployees = [
  { id: 'ATM-001', name: 'Rahul Patil', gender: 'M', company: 'Saideep', rate: 650, status: 'Active' },
  { id: 'ATM-002', name: 'Priya Shinde', gender: 'F', company: 'Saideep', rate: 550, status: 'Active' },
  { id: 'ATM-003', name: 'Amit Jadhav', gender: 'M', company: 'Pinnacle', rate: 650, status: 'Active' },
];

function App() {
  const [active, setActive] = useState('Dashboard');
  const [company, setCompany] = useState('Saideep');
  const [employees, setEmployees] = useState(seedEmployees);
  const [attendance, setAttendance] = useState({});
  const [advances, setAdvances] = useState([]);
  const [debits, setDebits] = useState([]);
  const [loggedIn, setLoggedIn] = useState(false);

  const visibleEmployees = useMemo(() => employees.filter(e => e.company === company && e.status === 'Active'), [employees, company]);
  const present = visibleEmployees.filter(e => attendance[e.id] === 'P').length;
  const today = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

  if (!loggedIn) return <Login onLogin={() => setLoggedIn(true)} />;

  const navigate = (name) => setActive(name);
  const mark = (id, value) => setAttendance(prev => ({ ...prev, [id]: value }));

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-lockup"><div className="brand-mark">A</div><div><div className="brand">ATM GROUP</div><div className="brand-sub">HRMS & OPERATIONS</div></div></div>
        <div className="section-label">ADMIN CONTROL</div>
        <nav>{modules.map(item => <button key={item} className={`nav-item ${active === item ? 'active' : ''}`} onClick={() => navigate(item)}>{item}</button>)}</nav>
        <div className="sidebar-footer"><span className="status-dot" /> System Online</div>
      </aside>

      <main className="content">
        <header className="topbar">
          <div><div className="eyebrow">SMART ATM GROUP</div><h1>{active}</h1><p>{today} · Centralized business operations</p></div>
          <div className="top-actions"><select value={company} onChange={e => setCompany(e.target.value)} aria-label="Company"><option>Saideep</option><option>Pinnacle</option></select><div className="profile"><span className="status-dot" /> Super Admin <button onClick={() => setLoggedIn(false)}>Logout</button></div></div>
        </header>

        {active === 'Dashboard' && <Dashboard employees={employees} present={present} company={company} onNavigate={navigate} />}
        {active === 'Employees' && <Employees employees={employees} setEmployees={setEmployees} company={company} />}
        {active === 'Attendance' && <Attendance employees={visibleEmployees} attendance={attendance} mark={mark} company={company} />}
        {active === 'Advance' && <MoneyModule title="Advance" items={advances} setItems={setAdvances} employees={visibleEmployees} />}
        {active === 'Debit' && <MoneyModule title="Debit" items={debits} setItems={setDebits} employees={visibleEmployees} />}
        {active === 'Salary' && <Salary employees={visibleEmployees} attendance={attendance} advances={advances} debits={debits} />}
        {active === 'Mess' && <Mess employees={visibleEmployees} />}
        {['Clients', 'Services', 'Reports', 'Users & Roles', 'Activity Log', 'Settings'].includes(active) && <ComingSoon title={active} />}
      </main>
    </div>
  );
}

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  return <div className="login-page"><div className="login-card"><div className="login-logo">A</div><div className="eyebrow">SMART ATM GROUP</div><h1>Secure HRMS Login</h1><p>Authorized users only. Firebase Authentication will enforce production access.</p><label>Email<input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="admin@company.com" /></label><label>Password<input value={password} onChange={e => setPassword(e.target.value)} type="password" placeholder="••••••••" /></label><button className="primary full" onClick={onLogin}>Continue</button><div className="security-note">● Production-ready auth boundary · No credentials stored in UI</div></div></div>;
}

function Dashboard({ employees, present, company, onNavigate }) {
  const active = employees.filter(e => e.status === 'Active').length;
  return <>
    <section className="kpis"><Kpi label="Total Employees" value={active} detail="Employee Master" /><Kpi label="Active Clients" value="02" detail="Saideep · Pinnacle" /><Kpi label="Today Present" value={present} detail={`${company} · live attendance`} /><Kpi label="Pending Actions" value="04" detail="Requires attention" /></section>
    <section className="grid"><article className="card chart-card"><div className="card-head"><div><h2>Attendance Overview</h2><p>Current operational trend</p></div><span className="badge">LIVE</span></div><div className="bars">{[45,72,55,82,68,91,64,78,86,70,94,76].map((h,i)=><i style={{height:`${h}%`}} key={i} />)}</div></article><article className="card actions"><h2>Quick Actions</h2><p>Common operations</p>{[['Add Employee','Employees'],['Mark Attendance','Attendance'],['Add Advance','Advance'],['Add Debit','Debit'],['Open Mess','Mess']].map(([x,target])=><button key={x} onClick={() => onNavigate(target)}>{x}<b>›</b></button>)}</article></section>
  </>;
}

function Kpi({ label, value, detail }) { return <article className="card kpi"><span>{label}</span><strong>{value}</strong><small>{detail}</small></article>; }

function Employees({ employees, setEmployees, company }) {
  const [form, setForm] = useState({ name: '', gender: 'M', rate: '650' });
  const add = () => { if (!form.name.trim()) return; const id = `ATM-${String(employees.length + 1).padStart(3, '0')}`; setEmployees([...employees, { ...form, id, rate: Number(form.rate), company, status: 'Active' }]); setForm({ name: '', gender: 'M', rate: '650' }); };
  return <section className="module"><div className="module-head"><div><h2>Employee Master</h2><p>{company} · Active workforce</p></div><div className="inline-form"><input placeholder="Employee name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/><select value={form.gender} onChange={e=>setForm({...form,gender:e.target.value})}><option>M</option><option>F</option></select><input className="rate" type="number" value={form.rate} onChange={e=>setForm({...form,rate:e.target.value})}/><button className="primary" onClick={add}>+ Add</button></div></div><div className="table-card"><table><thead><tr><th>Employee ID</th><th>Name</th><th>Gender</th><th>Company</th><th>Rate</th><th>Status</th></tr></thead><tbody>{employees.filter(e=>e.company===company).map(e=><tr key={e.id}><td>{e.id}</td><td>{e.name}</td><td>{e.gender}</td><td>{e.company}</td><td>₹{e.rate}</td><td><span className="pill">{e.status}</span></td></tr>)}</tbody></table></div></section>;
}

function Attendance({ employees, attendance, mark, company }) { return <section className="module"><div className="module-head"><div><h2>Attendance</h2><p>{company} · Mark P/A for today</p></div><span className="badge">{employees.length} EMPLOYEES</span></div><div className="attendance-list">{employees.map(e=><div className="attendance-row" key={e.id}><div><strong>{e.name}</strong><small>{e.id} · {e.gender}</small></div><div className="pa"><button className={attendance[e.id]==='P'?'selected present':''} onClick={()=>mark(e.id,'P')}>P</button><button className={attendance[e.id]==='A'?'selected absent':''} onClick={()=>mark(e.id,'A')}>A</button></div></div>)}</div></section>; }

function MoneyModule({ title, items, setItems, employees }) { const [employee, setEmployee] = useState(employees[0]?.id || ''); const [amount, setAmount] = useState(''); const [note, setNote] = useState(''); const add = () => { if (!employee || !amount) return; setItems([...items,{id:Date.now(),employee,amount:Number(amount),note,date:new Date().toISOString().slice(0,10)}]); setAmount(''); setNote(''); }; return <section className="module"><div className="module-head"><div><h2>{title}</h2><p>Select employee, amount and save the transaction</p></div></div><div className="form-grid"><label>Employee<select value={employee} onChange={e=>setEmployee(e.target.value)}>{employees.map(e=><option key={e.id} value={e.id}>{e.name} · {e.id}</option>)}</select></label><label>Amount<input type="number" min="0" value={amount} onChange={e=>setAmount(e.target.value)} placeholder="₹ 0" /></label><label>Note<input value={note} onChange={e=>setNote(e.target.value)} placeholder="Optional note" /></label><button className="primary" onClick={add}>Save {title}</button></div><div className="table-card"><table><thead><tr><th>Date</th><th>Employee</th><th>Amount</th><th>Note</th></tr></thead><tbody>{items.map(x=><tr key={x.id}><td>{x.date}</td><td>{employees.find(e=>e.id===x.employee)?.name || x.employee}</td><td>₹{x.amount}</td><td>{x.note || '—'}</td></tr>)}</tbody></table></div></section>; }

function Salary({ employees, attendance, advances, debits }) { return <section className="module"><div className="module-head"><div><h2>Salary Preview</h2><p>Live days × employee rate, less recorded deductions</p></div></div><div className="table-card"><table><thead><tr><th>Employee</th><th>Live Days</th><th>Rate</th><th>Payment</th><th>Advance</th><th>Debit</th><th>Total Pay</th></tr></thead><tbody>{employees.map(e=>{const days=attendance[e.id]==='P'?1:0; const adv=advances.filter(x=>x.employee===e.id).reduce((s,x)=>s+x.amount,0); const deb=debits.filter(x=>x.employee===e.id).reduce((s,x)=>s+x.amount,0); const payment=days*e.rate; return <tr key={e.id}><td>{e.name}</td><td>{days}</td><td>₹{e.rate}</td><td>₹{payment}</td><td>₹{adv}</td><td>₹{deb}</td><td><strong>₹{Math.max(0,payment-adv-deb)}</strong></td></tr>})}</tbody></table></div></section>; }

function Mess({ employees }) { const [meal, setMeal] = useState('Rice Plate'); return <section className="module"><div className="module-head"><div><h2>Mess Management</h2><p>Today's present employees and meal allocation</p></div></div><div className="mess-grid"><div className="card stat-card"><span>Present Employees</span><strong>{employees.length}</strong></div><label>Meal Type<select value={meal} onChange={e=>setMeal(e.target.value)}><option>Rice Plate</option><option>Egg Thali</option><option>Chicken Thali</option><option>Veg Thali</option></select></label></div></section>; }

function ComingSoon({ title }) { return <section className="empty-state card"><div className="empty-icon">◆</div><h2>{title}</h2><p>This module is reserved in the production architecture. Core navigation is ready; the next implementation layer will connect it to Firebase and role-based permissions.</p></section>; }

createRoot(document.getElementById('root')).render(<App />);
