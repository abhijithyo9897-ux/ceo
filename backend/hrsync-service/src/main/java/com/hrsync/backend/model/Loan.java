package com.hrsync.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "loans")
public class Loan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "employee_id", referencedColumnName = "employeeId")
    private Employee employee;

    private Double amount;
    private String type; // Advance, Heavy, etc.
    private String month;
    private Double paidAmount;
    private boolean isBlocked;

    public Loan() {}

    public Loan(Long id, Employee employee, Double amount, String type, String month, Double paidAmount, boolean isBlocked) {
        this.id = id;
        this.employee = employee;
        this.amount = amount;
        this.type = type;
        this.month = month;
        this.paidAmount = paidAmount;
        this.isBlocked = isBlocked;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Employee getEmployee() { return employee; }
    public void setEmployee(Employee employee) { this.employee = employee; }

    public Double getAmount() { return amount; }
    public void setAmount(Double amount) { this.amount = amount; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getMonth() { return month; }
    public void setMonth(String month) { this.month = month; }

    public Double getPaidAmount() { return paidAmount; }
    public void setPaidAmount(Double paidAmount) { this.paidAmount = paidAmount; }

    public boolean isBlocked() { return isBlocked; }
    public void setBlocked(boolean blocked) { isBlocked = blocked; }
}
