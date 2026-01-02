package com.hrsync.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.time.LocalDate;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "employees")
public class Employee {

    @Id
    @Column(unique = true)
    private String employeeId; // Custom ID like EMP001

    private String tier;

    // --- Personal Details ---
    private String fullName;
    private String gender;
    private LocalDate dateOfBirth;
    private Integer age;
    private Double salary;
    private String contactNumber;
    private String email;
    private String currentAddress;
    private String permanentAddress;

    // --- Employment Details ---
    private String department;
    private String designation;
    private LocalDate dateOfJoining;
    private String workLocation;
    private String employmentType; // Full-time, etc.
    private String workShift;

    // --- Bank Details ---
    private String bankName;
    private String accountHolderName;
    private String accountNumber;
    private String ifscCode;
    private String branchName;
    private String panNumber;

    // --- Status ---
    private boolean isActive = true;
}
