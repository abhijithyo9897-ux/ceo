package com.hrsync.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Table(name = "attendance_records")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AttendanceRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "employee_id") // Storing ID string directly for easier querying if needed, or link to Employee
    private String employeeId;

    private String employeeName;
    private String designation;
    
    private LocalDate date;
    
    private LocalTime inTime;
    private LocalTime outTime;
    
    private String status; // Present, Absent, Leave, etc.
    private String shift; // Morning, Evening, Night
    
    private Double overTimeHours;
    private boolean isLate;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getEmployeeId() { return employeeId; }
    public void setEmployeeId(String employeeId) { this.employeeId = employeeId; }

    public String getEmployeeName() { return employeeName; }
    public void setEmployeeName(String employeeName) { this.employeeName = employeeName; }

    public String getDesignation() { return designation; }
    public void setDesignation(String designation) { this.designation = designation; }

    public LocalDate getDate() { return date; }
    public void setDate(LocalDate date) { this.date = date; }

    public LocalTime getInTime() { return inTime; }
    public void setInTime(LocalTime inTime) { this.inTime = inTime; }

    public LocalTime getOutTime() { return outTime; }
    public void setOutTime(LocalTime outTime) { this.outTime = outTime; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getShift() { return shift; }
    public void setShift(String shift) { this.shift = shift; }

    public Double getOverTimeHours() { return overTimeHours; }
    public void setOverTimeHours(Double overTimeHours) { this.overTimeHours = overTimeHours; }

    public boolean isLate() { return isLate; }
    public void setLate(boolean late) { isLate = late; }

    @Transient
    private java.util.List<java.util.Map<String, String>> logs;
    public java.util.List<java.util.Map<String, String>> getLogs() { return logs; }
    public void setLogs(java.util.List<java.util.Map<String, String>> logs) { this.logs = logs; }
}
