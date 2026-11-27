import { useEffect, useState } from 'react';
import { CalendarPlus, Save, ArrowLeft } from 'lucide-react';
const empty = { teacher:'', subject:'', day:'Monday', startTime:'09:00', endTime:'10:00', room:'', section:'' };
export default function AddTimetable({ onSubmit, editing, onCancel }) {
  const [form, setForm] = useState(empty);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  useEffect(() => { setForm(editing ? { ...editing } : empty); setMessage(''); }, [editing]);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault(); setMessage('');
    if (Object.values(form).some(v => typeof v === 'string' && !v.trim())) { setMessage('Please fill in all fields.'); return; }
    if (form.endTime <= form.startTime) { setMessage('End time must be later than start time.'); return; }
    try { setBusy(true); await onSubmit(form); } catch (err) { setMessage(err.message || 'Unable to save entry.'); } finally { setBusy(false); }
  };
  return <div className="form-page"><div className="page-intro"><div><p className="eyebrow">TIMETABLE SETUP</p><h1>{editing ? 'Update Timetable' : 'Add New Timetable'}</h1><p className="muted">Enter the details below to create a timetable entry.</p></div><button className="secondary-btn" onClick={onCancel}><ArrowLeft size={17}/> Back</button></div>
    <form className="panel form-panel" onSubmit={submit}><div className="form-title"><div className="form-title-icon"><CalendarPlus/></div><div><h3>Timetable Information</h3><p>All fields are required</p></div></div>
      {message && <div className="form-error">{message}</div>}
      <div className="form-grid">
        <label>Teacher Name<input name="teacher" value={form.teacher} onChange={change} placeholder="Enter teacher name"/></label>
        <label>Subject<input name="subject" value={form.subject} onChange={change} placeholder="e.g. Java Programming"/></label>
        <label>Day<select name="day" value={form.day} onChange={change}>{['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'].map(d=><option key={d}>{d}</option>)}</select></label>
        <label>Section / Class<input name="section" value={form.section} onChange={change} placeholder="e.g. CSE-3A"/></label>
        <label>Start Time<input type="time" name="startTime" value={form.startTime} onChange={change}/></label>
        <label>End Time<input type="time" name="endTime" value={form.endTime} onChange={change}/></label>
        <label className="full-width">Room / Lab<input name="room" value={form.room} onChange={change} placeholder="e.g. Lab 204 / Room 12"/></label>
      </div>
      <div className="form-actions"><button type="button" className="secondary-btn" onClick={onCancel}>Cancel</button><button className="primary-btn" disabled={busy}><Save size={17}/>{busy ? 'Saving...' : editing ? 'Update Timetable' : 'Save Timetable'}</button></div>
    </form>
  </div>;
}
