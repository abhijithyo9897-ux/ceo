package com.hrsync.backend.repository;

import com.hrsync.backend.model.AttendanceRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface AttendanceRepository extends JpaRepository<AttendanceRecord, Long> {
    List<AttendanceRecord> findByDateAndShift(LocalDate date, String shift);
    List<AttendanceRecord> findByDateBetween(LocalDate startDate, LocalDate endDate);
}
