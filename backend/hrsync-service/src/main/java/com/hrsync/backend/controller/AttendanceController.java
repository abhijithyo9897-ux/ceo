package com.hrsync.backend.controller;

import com.hrsync.backend.model.AttendanceRecord;
import com.hrsync.backend.service.AttendanceService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/attendance")
public class AttendanceController {

    private final AttendanceService attendanceService;

    public AttendanceController(AttendanceService attendanceService) {
        this.attendanceService = attendanceService;
    }

    @GetMapping("/daily")
    public ResponseEntity<List<AttendanceRecord>> getDailyAttendance(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            @RequestParam(required = false) String shift,
            @RequestParam(required = false) String search) {
        return ResponseEntity.ok(attendanceService.getDailyAttendance(date, shift, search));
    }

    @PostMapping("/save-daily")
    public ResponseEntity<List<AttendanceRecord>> saveDailyAttendance(@RequestBody List<AttendanceRecord> records) {
        return ResponseEntity.ok(attendanceService.saveDailyAttendance(records));
    }
}
