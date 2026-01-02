package com.hrsync.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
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

    public PayrollRecord() {}

    public PayrollRecord(Long id, Employee employee, String month, Double basicSalary, Double salaryPackage, Double presentDays, Double overTimeDays, Double overTimeHours, Double overTimeAmount, Double rewardAmount, Double grossSalary, Double loanInstallment, Double advanceSalary, Double lateDeduction, Double epf, Double esi, Double totalDeduction, Double netCash, Double chequeAmount) {
        this.id = id;
        this.employee = employee;
        this.month = month;
        this.basicSalary = basicSalary;
        this.salaryPackage = salaryPackage;
        this.presentDays = presentDays;
        this.overTimeDays = overTimeDays;
        this.overTimeHours = overTimeHours;
        this.overTimeAmount = overTimeAmount;
        this.rewardAmount = rewardAmount;
        this.grossSalary = grossSalary;
        this.loanInstallment = loanInstallment;
        this.advanceSalary = advanceSalary;
        this.lateDeduction = lateDeduction;
        this.epf = epf;
        this.esi = esi;
        this.totalDeduction = totalDeduction;
        this.netCash = netCash;
        this.chequeAmount = chequeAmount;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Employee getEmployee() { return employee; }
    public void setEmployee(Employee employee) { this.employee = employee; }

    public String getMonth() { return month; }
    public void setMonth(String month) { this.month = month; }

    public Double getBasicSalary() { return basicSalary; }
    public void setBasicSalary(Double basicSalary) { this.basicSalary = basicSalary; }

    public Double getSalaryPackage() { return salaryPackage; }
    public void setSalaryPackage(Double salaryPackage) { this.salaryPackage = salaryPackage; }

    public Double getPresentDays() { return presentDays; }
    public void setPresentDays(Double presentDays) { this.presentDays = presentDays; }

    public Double getOverTimeDays() { return overTimeDays; }
    public void setOverTimeDays(Double overTimeDays) { this.overTimeDays = overTimeDays; }

    public Double getOverTimeHours() { return overTimeHours; }
    public void setOverTimeHours(Double overTimeHours) { this.overTimeHours = overTimeHours; }

    public Double getOverTimeAmount() { return overTimeAmount; }
    public void setOverTimeAmount(Double overTimeAmount) { this.overTimeAmount = overTimeAmount; }

    public Double getRewardAmount() { return rewardAmount; }
    public void setRewardAmount(Double rewardAmount) { this.rewardAmount = rewardAmount; }

    public Double getGrossSalary() { return grossSalary; }
    public void setGrossSalary(Double grossSalary) { this.grossSalary = grossSalary; }

    public Double getLoanInstallment() { return loanInstallment; }
    public void setLoanInstallment(Double loanInstallment) { this.loanInstallment = loanInstallment; }

    public Double getAdvanceSalary() { return advanceSalary; }
    public void setAdvanceSalary(Double advanceSalary) { this.advanceSalary = advanceSalary; }

    public Double getLateDeduction() { return lateDeduction; }
    public void setLateDeduction(Double lateDeduction) { this.lateDeduction = lateDeduction; }

    public Double getEpf() { return epf; }
    public void setEpf(Double epf) { this.epf = epf; }

    public Double getEsi() { return esi; }
    public void setEsi(Double esi) { this.esi = esi; }

    public Double getTotalDeduction() { return totalDeduction; }
    public void setTotalDeduction(Double totalDeduction) { this.totalDeduction = totalDeduction; }

    public Double getNetCash() { return netCash; }
    public void setNetCash(Double netCash) { this.netCash = netCash; }

    public Double getChequeAmount() { return chequeAmount; }
    public void setChequeAmount(Double chequeAmount) { this.chequeAmount = chequeAmount; }
}
