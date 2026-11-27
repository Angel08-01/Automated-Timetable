import { ClipboardList, Plus, Pencil, Trash2, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
export default function ManageTimetable({ entries, onEdit, onDelete, onAdd }) {
  const [search, setSearch] = useState('');
  const filtered = useMemo(() => entries.filter(e => [e.teacher,e.subject,e.day,e.room,e.section].join(' ').toLowerCase().includes(search.toLowerCase())), [entries,search]);
  return <div className="manage-page"><div className="page-intro"><div><p className="eyebrow">SCHEDULE RECORDS</p><h1>Manage Timetable</h1><p className="muted">View, edit and delete all timetable entries.</p></div><button className="primary-btn" onClick={onAdd}><Plus size={18}/> Add Timetable</button></div>
    <section className="panel table-panel"><div className="table-toolbar"><div><h3>All Timetable Entries</h3><p>{entries.length} total records</p></div><div className="search-box"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search timetable..."/></div></div>
      {filtered.length === 0 ? <div className="empty-state"><ClipboardList size={36}/><b>{entries.length ? 'No matching entries' : 'No timetable entries yet'}</b><span>{entries.length ? 'Try another search term.' : 'Click Add Timetable to create your first entry.'}</span></div> :
      <div className="table-wrap"><table><thead><tr><th>SUBJECT</th><th>TEACHER</th><th>DAY</th><th>TIME</th><th>ROOM / LAB</th><th>SECTION</th><th>ACTIONS</th></tr></thead><tbody>
        {filtered.map(e=><tr key={e.id}><td><b className="table-subject">{e.subject}</b></td><td>{e.teacher}</td><td><span className="day-pill">{e.day}</span></td><td>{e.startTime} – {e.endTime}</td><td>{e.room}</td><td>{e.section}</td><td><div className="row-actions"><button className="icon-btn edit" title="Edit" onClick={()=>onEdit(e)}><Pencil size={16}/></button><button className="icon-btn delete" title="Delete" onClick={()=>onDelete(e.id)}><Trash2 size={16}/></button></div></td></tr>)}
      </tbody></table></div>}
    </section>
  </div>;
}
