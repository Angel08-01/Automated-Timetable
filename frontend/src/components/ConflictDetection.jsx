import { useState } from "react";
export default function ConflictDetection({conflicts,onToggleStatus,onRefresh}) {
 const [type,setType]=useState("ALL");
 const visible=type==="ALL"?conflicts:conflicts.filter(c=>c.type===type);
 const time=e=>`${e.startTime}-${e.endTime}`;
 return <section className="panel conflict-panel">
  <div className="conflict-controls"><div><h3>Detected Conflicts</h3><p>Overlapping teacher, room and section schedules</p></div>
   <div><select value={type} onChange={e=>setType(e.target.value)}><option value="ALL">All Types</option><option value="ROOM">Room</option><option value="TEACHER">Teacher</option><option value="SECTION">Section</option><option value="DUPLICATE">Duplicate</option></select><button className="secondary-btn" onClick={onRefresh}>Refresh Scan</button></div>
  </div>
  {!visible.length?<div className="empty-state"><b>No conflicts found</b><span>Your current timetable has no matching overlaps.</span></div>:
   <div className="conflict-list">{visible.map(c=><article className={`conflict-card ${c.status.toLowerCase()}`} key={c.key}>
    <div className="conflict-head"><span className={`conflict-tag ${c.type.toLowerCase()}`}>{c.type}</span><span className={`conflict-status ${c.status.toLowerCase()}`}>{c.status}</span></div>
    <p>{c.description}</p>
    <div className="conflict-entries">{[c.entry1,c.entry2].map((e,i)=><div key={i}><b>Entry {i+1}</b> · {e.subject} · {e.teacher} · {e.room} · {e.section} · {e.day} {time(e)}</div>)}</div>
    <button className="primary-btn" onClick={()=>onToggleStatus(c)}>{c.status==="RESOLVED"?"Mark Unresolved":"Mark Resolved"}</button>
   </article>)}</div>}
 </section>;
}
