import { CalendarDays, BookOpen, Users, DoorOpen, AlertTriangle, Plus, ClipboardList, ArrowUpRight } from 'lucide-react';
const cards = [
  { key:'totalEntries', label:'Total Entries', icon:CalendarDays, tone:'purple' },
  { key:'totalSubjects', label:'Total Subjects', icon:BookOpen, tone:'blue' },
  { key:'totalTeachers', label:'Total Teachers', icon:Users, tone:'green' },
  { key:'totalRooms', label:'Total Rooms', icon:DoorOpen, tone:'orange' },
  { key:'conflicts', label:'Conflicts Found', icon:AlertTriangle, tone:'red' }
];
export default function Dashboard({ stats, entries, onNavigate }) {
  return <div className="dashboard-page">
    <div className="welcome-row"><div><p className="eyebrow">OVERVIEW</p><h1>Welcome to your Dashboard</h1><p className="muted">Here is what's happening with your timetable today.</p></div><button className="primary-btn" onClick={() => onNavigate('add')}><Plus size={18}/> Add New Timetable</button></div>
    <div className="stats-grid">{cards.map(({key,label,icon:Icon,tone}) => <div className="stat-card" key={key}><div className={`stat-icon ${tone}`}><Icon size={21}/></div><div className="stat-label">{label}</div><div className="stat-number">{stats[key] ?? 0}</div><div className="stat-foot">Current records <ArrowUpRight size={14}/></div></div>)}</div>
    <div className="dashboard-lower">
      <section className="panel recent-panel"><div className="panel-heading"><div><h3>Recent Timetable Entries</h3><p>Latest added schedule records</p></div><button className="text-btn" onClick={() => onNavigate('manage')}>View all <ArrowUpRight size={15}/></button></div>
        {entries.length === 0 ? <div className="empty-state"><CalendarDays size={34}/><b>No timetable entries yet</b><span>Add your first timetable to get started.</span></div> :
        <div className="recent-list">{entries.slice(-5).reverse().map(e => <div className="recent-row" key={e.id}><div className="subject-badge">{(e.subject || '?').slice(0,1).toUpperCase()}</div><div className="recent-main"><b>{e.subject}</b><span>{e.teacher} · {e.section}</span></div><div className="recent-time">{e.day}<span>{e.startTime} - {e.endTime}</span></div></div>)}</div>}
      </section>
      <section className="panel actions-panel"><div className="panel-heading"><div><h3>Quick Actions</h3><p>Manage your schedule easily</p></div></div>
        <button className="quick-action" onClick={() => onNavigate('add')}><span className="quick-icon purple"><Plus/></span><span><b>Add Timetable</b><small>Create a new schedule entry</small></span><ArrowUpRight size={17}/></button>
        <button className="quick-action" onClick={() => onNavigate('manage')}><span className="quick-icon blue"><ClipboardList/></span><span><b>Manage Timetable</b><small>Edit or remove existing entries</small></span><ArrowUpRight size={17}/></button>
      </section>
    </div>
  </div>;
}
