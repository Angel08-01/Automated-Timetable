export default function ConflictReport({conflicts}) {
 return <section className="panel conflict-panel"><div className="conflict-controls"><div><h3>Conflict Summary Report</h3><p>Printable report of detected timetable conflicts</p></div><button className="secondary-btn" onClick={()=>window.print()}>Print Report</button></div>
 {conflicts.length===0?<div className="empty-state">No conflicts to report.</div>:<div className="table-wrap"><table><thead><tr><th>Type</th><th>Entry 1</th><th>Entry 2</th><th>Description</th><th>Status</th></tr></thead><tbody>{conflicts.map(c=><tr key={c.key}><td>{c.type}</td><td>{c.entry1.subject} ({c.entry1.teacher})</td><td>{c.entry2.subject} ({c.entry2.teacher})</td><td>{c.description}</td><td>{c.status}</td></tr>)}</tbody></table></div>}</section>;
}
