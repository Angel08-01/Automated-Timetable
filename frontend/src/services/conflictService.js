const BASE = 'http://localhost:8080/api/timetables/conflicts';
async function request(url, options={}) {
  const res=await fetch(url,{headers:{'Content-Type':'application/json'},...options});
  const data=await res.json().catch(()=>({}));
  if(!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}
export const fetchConflicts=()=>request(BASE);
export const changeConflictStatus=(key,status)=>request(`${BASE}/${encodeURIComponent(key)}`,{method:'PATCH',body:JSON.stringify({status})});
