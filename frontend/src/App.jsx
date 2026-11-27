import { useEffect, useState } from 'react';
import { LayoutDashboard, CalendarPlus, ClipboardList, GraduationCap, Menu, X } from 'lucide-react';
import './App.css';
import Dashboard from './pages/Dashboard.jsx';
import AddTimetable from './pages/AddTimetable.jsx';
import ManageTimetable from './pages/ManageTimetable.jsx';
import ConflictDetection from './components/ConflictDetection.jsx';
import ConflictReport from './components/ConflictReport.jsx';
import { fetchConflicts, changeConflictStatus } from './services/conflictService.js';
import { getAllTimetables, getStats, addTimetable, updateTimetable, deleteTimetable } from './services/timetableService.js';

export default function App() {
  const [page, setPage] = useState('dashboard');
  const [entries, setEntries] = useState([]);
  const [stats, setStats] = useState({ totalEntries: 0, totalSubjects: 0, totalTeachers: 0, totalRooms: 0, conflicts: 0 });
  const [editing, setEditing] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [error, setError] = useState('');
  const [conflictData, setConflictData] = useState({total:0, unresolved:0, resolved:0, conflicts:[]});

  const refresh = async () => {
    try {
      const [list, numbers] = await Promise.all([getAllTimetables(), getStats()]);
      setEntries(list); setStats(numbers); setError('');
      try { setConflictData(await fetchConflicts()); } catch {}
    } catch { setError('Java backend connect nahi ho raha. Backend terminal mein mvn spring-boot:run chalayein.'); }
  };
  useEffect(() => { refresh(); }, []);

  const handleAdd = async (data) => { await addTimetable(data); await refresh(); setPage('manage'); setEditing(null); };
  const handleUpdate = async (data) => { await updateTimetable(editing.id, data); await refresh(); setEditing(null); setPage('manage'); };
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this timetable?')) { await deleteTimetable(id); await refresh(); }
  };
  const startEdit = (entry) => { setEditing(entry); setPage('add'); };
  const navigate = (target) => { setPage(target); setEditing(null); setSidebarOpen(false); };

  return <div className="app-shell">
    <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
      <div className="brand"><div className="brand-mark"><GraduationCap size={23}/></div><div><strong>TimeTable</strong><span>Management System</span></div><button className="close-menu" onClick={() => setSidebarOpen(false)}><X/></button></div>
      <div className="nav-label">MENU</div>
      <button className={`nav-item ${page === 'dashboard' ? 'active' : ''}`} onClick={() => navigate('dashboard')}><LayoutDashboard size={19}/> Dashboard</button>
      <button className={`nav-item ${page === 'add' ? 'active' : ''}`} onClick={() => navigate('add')}><CalendarPlus size={19}/> Add Timetable</button>
      <button className={`nav-item ${page === 'manage' ? 'active' : ''}`} onClick={() => navigate('manage')}><ClipboardList size={19}/> Manage Timetable</button>
      <button className={`nav-item ${page === 'conflicts' ? 'active' : ''}`} onClick={() => navigate('conflicts')}><ClipboardList size={19}/> Conflict Detection</button>
      <button className={`nav-item ${page === 'report' ? 'active' : ''}`} onClick={() => navigate('report')}><ClipboardList size={19}/> Conflict Report</button>
      <div className="sidebar-bottom"><div className="profile-dot">M1</div><div><b>Member 1</b><span>Administrator</span></div></div>
    </aside>
    {sidebarOpen && <div className="scrim" onClick={() => setSidebarOpen(false)} />}
    <main className="main-area">
      <header className="topbar"><button className="menu-button" onClick={() => setSidebarOpen(true)}><Menu/></button><div><span className="top-eyebrow">AUTOMATED TIMETABLE</span><h2>{page === 'dashboard' ? 'Dashboard' : page === 'add' ? (editing ? 'Edit Timetable' : 'Add Timetable') : page === 'manage' ? 'Manage Timetable' : page === 'conflicts' ? 'Conflict Detection' : 'Conflict Report'}</h2></div><div className="top-user"><span className="online-dot"></span> System Online</div></header>
      {error && <div className="error-banner">{error}</div>}
      <div className="page-content">
        {page === 'dashboard' && <Dashboard stats={stats} entries={entries} onNavigate={navigate}/>}
        {page === 'add' && <AddTimetable onSubmit={editing ? handleUpdate : handleAdd} editing={editing} onCancel={() => navigate('dashboard')}/>}
        {page === 'manage' && <ManageTimetable entries={entries} onEdit={startEdit} onDelete={handleDelete} onAdd={() => navigate('add')}/>}
        {page === 'conflicts' && <><div className="stats-grid conflict-stats"><div className="stat-card"><div className="stat-label">Total Conflicts</div><div className="stat-number">{conflictData.total}</div></div><div className="stat-card"><div className="stat-label">Unresolved</div><div className="stat-number">{conflictData.unresolved}</div></div><div className="stat-card"><div className="stat-label">Resolved</div><div className="stat-number">{conflictData.resolved}</div></div></div><ConflictDetection conflicts={conflictData.conflicts} onRefresh={refresh} onToggleStatus={async item => { await changeConflictStatus(item.key,item.status === 'RESOLVED' ? 'UNRESOLVED' : 'RESOLVED'); await refresh(); }}/></>}
        {page === 'report' && <ConflictReport conflicts={conflictData.conflicts}/>}
      </div>
      <footer className="footer">Automated Timetable Conflict Detector <span>•</span> Member 1 Module</footer>
    </main>
  </div>;
}
