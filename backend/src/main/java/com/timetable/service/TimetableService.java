package com.timetable.service;

import com.timetable.model.TimetableEntry;
import org.springframework.stereotype.Service;
import java.time.LocalTime;
import java.util.*;

@Service
public class TimetableService {
    private final List<TimetableEntry> timetableList = new ArrayList<>();
    private final Map<String,String> conflictStatuses = new HashMap<>();
    private long nextId = 1;

    public synchronized TimetableEntry addTimetable(TimetableEntry entry) {
        validate(entry); entry.setId(nextId++); timetableList.add(entry); return entry;
    }
    public synchronized List<TimetableEntry> getAllTimetables() { return new ArrayList<>(timetableList); }
    public synchronized TimetableEntry updateTimetable(long id, TimetableEntry updated) {
        validate(updated);
        for (int i=0;i<timetableList.size();i++) if(timetableList.get(i).getId()==id) {
            updated.setId(id); timetableList.set(i,updated); return updated;
        }
        throw new IllegalArgumentException("Timetable entry not found.");
    }
    public synchronized boolean deleteTimetable(long id) { return timetableList.removeIf(x -> x.getId()==id); }
    public synchronized long countUnique(String field) {
        return timetableList.stream().map(x -> switch(field) {
            case "subject" -> x.getSubject(); case "teacher" -> x.getTeacher(); case "room" -> x.getRoom(); default -> "";
        }).filter(x -> x!=null && !x.isBlank()).distinct().count();
    }
    public synchronized List<Map<String,Object>> findConflicts() {
        List<Map<String,Object>> result=new ArrayList<>(); int id=1;
        for(int i=0;i<timetableList.size();i++) for(int j=i+1;j<timetableList.size();j++) {
            TimetableEntry a=timetableList.get(i), b=timetableList.get(j);
            if(!a.getDay().equalsIgnoreCase(b.getDay()) || !overlap(a,b)) continue;
            boolean duplicate=same(a.getSubject(),b.getSubject()) && same(a.getTeacher(),b.getTeacher())
                && same(a.getRoom(),b.getRoom()) && same(a.getSection(),b.getSection())
                && same(a.getStartTime(),b.getStartTime()) && same(a.getEndTime(),b.getEndTime());
            if(duplicate) { result.add(conflict(id++,"DUPLICATE",a,b,"Duplicate timetable entry for "+a.getSubject())); continue; }
            if(same(a.getTeacher(),b.getTeacher())) result.add(conflict(id++,"TEACHER",a,b,a.getTeacher()+" has overlapping classes: "+a.getSubject()+" and "+b.getSubject()));
            if(same(a.getRoom(),b.getRoom())) result.add(conflict(id++,"ROOM",a,b,a.getRoom()+" is booked for overlapping classes."));
            if(!blank(a.getSection()) && same(a.getSection(),b.getSection())) result.add(conflict(id++,"SECTION",a,b,"Section "+a.getSection()+" has overlapping classes."));
        }
        return result;
    }
    private Map<String,Object> conflict(int id,String type,TimetableEntry a,TimetableEntry b,String description) {
        String key=type+"-"+a.getId()+"-"+b.getId();
        Map<String,Object> m=new LinkedHashMap<>(); m.put("id",id);m.put("key",key);m.put("type",type);
        m.put("entry1",a);m.put("entry2",b);m.put("description",description);
        m.put("status",conflictStatuses.getOrDefault(key,"UNRESOLVED"));return m;
    }
    public synchronized Map<String,Object> conflictSummary() {
        List<Map<String,Object>> conflicts=findConflicts();
        long resolved=conflicts.stream().filter(c -> "RESOLVED".equals(c.get("status"))).count();
        Map<String,Object> data=new LinkedHashMap<>();data.put("total",conflicts.size());
        data.put("resolved",resolved);data.put("unresolved",conflicts.size()-resolved);data.put("conflicts",conflicts);return data;
    }
    public synchronized Map<String,Object> updateConflictStatus(String key,String status) {
        if(!"RESOLVED".equals(status) && !"UNRESOLVED".equals(status)) throw new IllegalArgumentException("Invalid status");
        boolean exists=findConflicts().stream().anyMatch(c -> key.equals(c.get("key")));
        if(!exists) throw new IllegalArgumentException("Conflict not found");
        conflictStatuses.put(key,status);return Map.of("key",key,"status",status);
    }
    public synchronized List<TimetableEntry> filter(String field,String value) {
        List<TimetableEntry> found=new ArrayList<>();
        for(TimetableEntry e:timetableList) {
            String candidate=switch(field){case "teacher"->e.getTeacher();case "subject"->e.getSubject();case "room"->e.getRoom();default->"";};
            if(candidate!=null && candidate.equalsIgnoreCase(value)) found.add(e);
        }
        found.sort(Comparator.comparing(TimetableEntry::getDay).thenComparing(TimetableEntry::getStartTime));return found;
    }
    public synchronized Map<String,List<TimetableEntry>> weeklyIndex() {
        Map<String,List<TimetableEntry>> result=new LinkedHashMap<>();
        for(String day:List.of("Monday","Tuesday","Wednesday","Thursday","Friday","Saturday")) result.put(day,new ArrayList<>());
        for(TimetableEntry e:timetableList) result.computeIfAbsent(e.getDay(),k->new ArrayList<>()).add(e);
        result.values().forEach(list->list.sort(Comparator.comparing(TimetableEntry::getStartTime)));return result;
    }
    public synchronized long countConflicts() { return findConflicts().size(); }
    private boolean overlap(TimetableEntry a,TimetableEntry b) {
        return LocalTime.parse(a.getStartTime()).isBefore(LocalTime.parse(b.getEndTime()))
            && LocalTime.parse(b.getStartTime()).isBefore(LocalTime.parse(a.getEndTime()));
    }
    private boolean same(String a,String b){return a!=null && b!=null && a.trim().equalsIgnoreCase(b.trim());}
    private void validate(TimetableEntry e) {
        if(e==null||blank(e.getTeacher())||blank(e.getSubject())||blank(e.getDay())||blank(e.getStartTime())||blank(e.getEndTime())||blank(e.getRoom())||blank(e.getSection()))
            throw new IllegalArgumentException("Please fill in all fields.");
        try { if(!LocalTime.parse(e.getEndTime()).isAfter(LocalTime.parse(e.getStartTime()))) throw new IllegalArgumentException("End time must be later than start time."); }
        catch(java.time.format.DateTimeParseException ex){throw new IllegalArgumentException("Please enter a valid start and end time.");}
    }
    private boolean blank(String s){return s==null||s.trim().isEmpty();}
}
