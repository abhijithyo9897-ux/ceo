package com.hrsync.backend.service;

import com.hrsync.backend.model.AttendanceRecord;
import com.hrsync.backend.repository.AttendanceRecordRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AttendanceService {

    private final AttendanceRecordRepository attendanceRepository;

    public AttendanceService(AttendanceRecordRepository attendanceRepository) {
        this.attendanceRepository = attendanceRepository;
    }

    public List<AttendanceRecord> getDailyAttendance(LocalDate date, String shift, String search) {
        List<AttendanceRecord> records = attendanceRepository.findByDate(date);
        
        if (shift != null && !shift.isEmpty() && !shift.equals("All")) {
            records = records.stream()
                    .filter(r -> shift.equalsIgnoreCase(r.getShift()))
                    .collect(Collectors.toList());
        }

        if (search != null && !search.isEmpty()) {
            String lowerSearch = search.toLowerCase();
            records = records.stream()
                    .filter(r -> (r.getEmployeeName() != null && r.getEmployeeName().toLowerCase().contains(lowerSearch)) ||
                                 (r.getEmployeeId() != null && r.getEmployeeId().toLowerCase().contains(lowerSearch)))
                    .collect(Collectors.toList());
        }
        
        return records;
    }

    @Transactional
    public List<AttendanceRecord> saveDailyAttendance(List<AttendanceRecord> records) {
        return attendanceRepository.saveAll(records);
    }
}
