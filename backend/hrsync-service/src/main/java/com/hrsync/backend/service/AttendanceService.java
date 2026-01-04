package com.hrsync.backend.service;

import com.hrsync.backend.model.AttendanceRecord;
import com.hrsync.backend.model.Employee;
import com.hrsync.backend.repository.AttendanceRepository;
import com.hrsync.backend.repository.EmployeeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final EmployeeRepository employeeRepository;
    private final KafkaTemplate<String, Object> kafkaTemplate;

    public AttendanceService(AttendanceRepository attendanceRepository, 
                             EmployeeRepository employeeRepository, 
                             KafkaTemplate<String, Object> kafkaTemplate) {
        this.attendanceRepository = attendanceRepository;
        this.employeeRepository = employeeRepository;
        this.kafkaTemplate = kafkaTemplate;
    }

    public List<AttendanceRecord> getAttendance(LocalDate date, String shift, String search) {
        List<Employee> employees = employeeRepository.findAll();
        List<AttendanceRecord> records = attendanceRepository.findByDateAndShift(date, shift);

        Map<String, AttendanceRecord> recordMap = records.stream()
                .collect(Collectors.toMap(AttendanceRecord::getEmployeeId, r -> r));

        List<AttendanceRecord> result = new ArrayList<>();

        for (Employee emp : employees) {
            if (recordMap.containsKey(emp.getEmployeeId())) {
                result.add(recordMap.get(emp.getEmployeeId()));
            } else {
                AttendanceRecord newRecord = new AttendanceRecord();
                newRecord.setEmployeeId(emp.getEmployeeId());
                newRecord.setEmployeeName(emp.getFullName());
                newRecord.setDesignation(emp.getDesignation());
                newRecord.setDate(date);
                newRecord.setShift(shift);
                newRecord.setStatus("Absent");
                result.add(newRecord);
            }
        }
        
        if (search != null && !search.isEmpty()) {
            String lower = search.toLowerCase();
            return result.stream()
                .filter(r -> (r.getEmployeeName() != null && r.getEmployeeName().toLowerCase().contains(lower)) ||
                             (r.getEmployeeId() != null && r.getEmployeeId().toLowerCase().contains(lower)))
                .collect(Collectors.toList());
        }

        return result;
    }

    public List<AttendanceRecord> getAttendanceHistory(LocalDate startDate, LocalDate endDate, String search) {
        List<AttendanceRecord> records = attendanceRepository.findByDateBetween(startDate, endDate);

        if (search != null && !search.isEmpty()) {
            String lower = search.toLowerCase();
            return records.stream()
                .filter(r -> (r.getEmployeeName() != null && r.getEmployeeName().toLowerCase().contains(lower)) ||
                             (r.getEmployeeId() != null && r.getEmployeeId().toLowerCase().contains(lower)))
                .collect(Collectors.toList());
        }
        return records;
    }

    @org.springframework.transaction.annotation.Transactional
    public List<AttendanceRecord> saveAttendance(List<AttendanceRecord> records) {
        // Map logs to In/Out Time
        for (AttendanceRecord record : records) {
            System.out.println("Saving record for: " + record.getEmployeeName() + " Date: " + record.getDate());
            if (record.getLogs() != null && !record.getLogs().isEmpty()) {
                Map<String, String> firstLog = record.getLogs().get(0);
                
                String checkIn = firstLog.get("checkIn");
                if (checkIn != null && !checkIn.isEmpty()) {
                    try {
                        record.setInTime(LocalTime.parse(checkIn));
                    } catch (Exception e) {
                         // ignore or log
                    }
                } else {
                    record.setInTime(null);
                }

                String checkOut = firstLog.get("checkOut");
                if (checkOut != null && !checkOut.isEmpty()) {
                    try {
                         record.setOutTime(LocalTime.parse(checkOut));
                    } catch (Exception e) {
                        // ignore or log
                    }
                } else {
                    record.setOutTime(null);
                }
            }
            // Ensure ID is null if 0
            if (record.getId() != null && record.getId() == 0) {
                record.setId(null);
            }
        }

        List<AttendanceRecord> savedRecords = attendanceRepository.saveAll(records);

        // Publish events
        for (AttendanceRecord record : savedRecords) {
            try {
                kafkaTemplate.send("attendance-updates", record);
            } catch (Exception e) {
                System.err.println("Failed to send Kafka event for attendance: " + e.getMessage());
            }
        }

        return savedRecords;
    }
}
