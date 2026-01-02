package com.hrsync.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "payroll_records")
public class PayrollRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "employee_id", referencedColumnName = "employeeId")
    private Employee employee;

    private String month; // e.g., "Dec 2025"
    
    // --- Earnings ---
    private Double basicSalary;
    private Double salaryPackage; // CTC like
    
    // --- Attendance Data ---
    private Double presentDays;
    private Double overTimeDays;
    private Double overTimeHours;

    // --- Calculated ---
    private Double overTimeAmount;
    private Double rewardAmount;
    private Double grossSalary;

    // --- Deductions ---
    private Double loanInstallment;
    private Double advanceSalary;
    private Double lateDeduction; // Short time amount
    private Double epf;
    private Double esi;
    private Double totalDeduction;

    // --- Net Pay ---
    private Double netCash;
    private Double chequeAmount;
}
