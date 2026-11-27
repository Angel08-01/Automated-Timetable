package com.timetable.model;

public class TimetableEntry {
    private long id;
    private String teacher;
    private String subject;
    private String day;
    private String startTime;
    private String endTime;
    private String room;
    private String section;

    public TimetableEntry() {}

    public TimetableEntry(long id, String teacher, String subject, String day,
                          String startTime, String endTime, String room, String section) {
        this.id = id; this.teacher = teacher; this.subject = subject; this.day = day;
        this.startTime = startTime; this.endTime = endTime; this.room = room; this.section = section;
    }

    public long getId() { return id; }
    public void setId(long id) { this.id = id; }
    public String getTeacher() { return teacher; }
    public void setTeacher(String teacher) { this.teacher = teacher; }
    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }
    public String getDay() { return day; }
    public void setDay(String day) { this.day = day; }
    public String getStartTime() { return startTime; }
    public void setStartTime(String startTime) { this.startTime = startTime; }
    public String getEndTime() { return endTime; }
    public void setEndTime(String endTime) { this.endTime = endTime; }
    public String getRoom() { return room; }
    public void setRoom(String room) { this.room = room; }
    public String getSection() { return section; }
    public void setSection(String section) { this.section = section; }
}
