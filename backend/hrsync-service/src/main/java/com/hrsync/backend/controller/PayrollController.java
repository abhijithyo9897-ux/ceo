package com.hrsync.backend.controller;

import com.hrsync.backend.model.PayrollRecord;
import com.hrsync.backend.service.PayrollService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payroll")
public class PayrollController {

    private final PayrollService payrollService;

    public PayrollController(PayrollService payrollService) {
        this.payrollService = payrollService;
    }

    @GetMapping
    public ResponseEntity<List<PayrollRecord>> getAllPayroll() {
        return ResponseEntity.ok(payrollService.getAllPayrollRecords());
    }

    @PostMapping
    public ResponseEntity<PayrollRecord> createPayroll(@RequestBody PayrollRecord record) {
        return ResponseEntity.ok(payrollService.createPayrollRecord(record));
    }
}
