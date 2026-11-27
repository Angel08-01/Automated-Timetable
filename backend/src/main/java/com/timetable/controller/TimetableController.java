package com.timetable.controller;
import com.timetable.model.TimetableEntry;
import com.timetable.service.TimetableService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/timetables")
@CrossOrigin(origins = "http://localhost:5173")
public class TimetableController {
 private final TimetableService service;
 public TimetableController(TimetableService service){this.service=service;}
 @GetMapping public ResponseEntity<?> getAll(){return ResponseEntity.ok(service.getAllTimetables());}
 @PostMapping public ResponseEntity<?> add(@RequestBody TimetableEntry e){try{return ResponseEntity.ok(service.addTimetable(e));}catch(IllegalArgumentException x){return ResponseEntity.badRequest().body(Map.of("message",x.getMessage()));}}
 @PutMapping("/{id}") public ResponseEntity<?> update(@PathVariable long id,@RequestBody TimetableEntry e){try{return ResponseEntity.ok(service.updateTimetable(id,e));}catch(IllegalArgumentException x){return ResponseEntity.badRequest().body(Map.of("message",x.getMessage()));}}
 @DeleteMapping("/{id}") public ResponseEntity<?> delete(@PathVariable long id){if(service.deleteTimetable(id))return ResponseEntity.ok(Map.of("message","Deleted successfully"));return ResponseEntity.notFound().build();}
 @GetMapping("/stats") public ResponseEntity<?> stats(){return ResponseEntity.ok(Map.of("totalEntries",service.getAllTimetables().size(),"totalSubjects",service.countUnique("subject"),"totalTeachers",service.countUnique("teacher"),"totalRooms",service.countUnique("room"),"conflicts",service.countConflicts()));}
 @GetMapping("/conflicts") public ResponseEntity<?> conflicts(){return ResponseEntity.ok(service.conflictSummary());}
 @PatchMapping("/conflicts/{key}") public ResponseEntity<?> updateConflict(@PathVariable String key,@RequestBody Map<String,String> body){try{return ResponseEntity.ok(service.updateConflictStatus(key,body.get("status")));}catch(IllegalArgumentException e){return ResponseEntity.badRequest().body(Map.of("message",e.getMessage()));}}
 @GetMapping("/weekly") public ResponseEntity<?> weekly(){return ResponseEntity.ok(service.weeklyIndex());}
 @GetMapping("/filter/{field}/{value}") public ResponseEntity<?> filter(@PathVariable String field,@PathVariable String value){if(!java.util.List.of("teacher","subject","room").contains(field))return ResponseEntity.badRequest().body(Map.of("message","Use teacher, subject or room"));return ResponseEntity.ok(service.filter(field,value));}
}
