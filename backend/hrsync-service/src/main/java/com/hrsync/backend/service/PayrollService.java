package com.hrsync.backend.service;

import com.hrsync.backend.model.PayrollRecord;
import com.hrsync.backend.repository.PayrollRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class PayrollService {

    private final PayrollRepository payrollRepository;

    public PayrollService(PayrollRepository payrollRepository) {
        this.payrollRepository = payrollRepository;
    }

    public List<PayrollRecord> getAllPayrollRecords() {
        return payrollRepository.findAll();
    }

    public List<PayrollRecord> getPayrollByMonth(String month) {
        return payrollRepository.findByMonth(month);
    }

    @Transactional
    public PayrollRecord createPayrollRecord(PayrollRecord record) {
        return payrollRepository.save(record);
    }
}
