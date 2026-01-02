package com.hrsync.backend.service;

import com.hrsync.backend.model.Employee;
import com.hrsync.backend.repository.EmployeeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class EmployeeService {

    private final EmployeeRepository employeeRepository;

    public EmployeeService(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    public Employee getEmployeeById(String id) {
        return employeeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found with id: " + id));
    }

    @Transactional
    public Employee registerEmployee(Employee employee) {
        // Logic to generate ID if not present can go here if needed, 
        // but assuming frontend sends one or we stick to DB auto-gen for numeric IDs.
        // Since ID is String (EMP001), let's assume it's passed or generated.
        return employeeRepository.save(employee);
    }
    
    // Specific updates
    @Transactional
    public Employee updatePersonalDetails(String id, Employee details) {
        Employee emp = getEmployeeById(id);
        emp.setFullName(details.getFullName());
        emp.setGender(details.getGender());
        emp.setDateOfBirth(details.getDateOfBirth());
        // ... map other fields
        return employeeRepository.save(emp);
    }

    @Transactional
    public void deleteEmployee(String id) {
        employeeRepository.deleteById(id);
    }
}
