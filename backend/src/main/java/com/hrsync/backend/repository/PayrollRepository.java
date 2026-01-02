package com.hrsync.backend.repository;

import com.hrsync.backend.model.PayrollRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface PayrollRepository extends JpaRepository<PayrollRecord, Long> {
    List<PayrollRecord> findByMonth(String month);
    List<PayrollRecord> findByEmployee_EmployeeId(String employeeId);
}
