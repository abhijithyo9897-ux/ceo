package com.hrsync.backend.service;

import com.hrsync.backend.model.Employee;
import com.hrsync.backend.model.EmergencyContact;
import com.hrsync.backend.model.EmployeeDocument;
import com.hrsync.backend.repository.EmployeeRepository;
import com.hrsync.backend.repository.EmergencyContactRepository;
import com.hrsync.backend.repository.EmployeeDocumentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final EmergencyContactRepository emergencyContactRepository;
    private final EmployeeDocumentRepository employeeDocumentRepository;

    public EmployeeService(EmployeeRepository employeeRepository, 
                           EmergencyContactRepository emergencyContactRepository,
                           EmployeeDocumentRepository employeeDocumentRepository) {
        this.employeeRepository = employeeRepository;
        this.emergencyContactRepository = emergencyContactRepository;
        this.employeeDocumentRepository = employeeDocumentRepository;
    }

    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    public Employee getEmployeeById(String id) {
        return employeeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found with id: " + id));
    }

    public String getNextEmpId(String tier) {
        long count = employeeRepository.count();
        return String.format("EMP%03d", count + 1);
    }

    @Transactional
    public Employee registerEmployee(Employee employee) {
        if (employee.getEmployeeId() == null || employee.getEmployeeId().isEmpty()) {
            employee.setEmployeeId(getNextEmpId(employee.getTier()));
        }

        // Set Created By from Security Context
        org.springframework.security.core.Authentication authentication = org.springframework.security.core.context.SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null && authentication.isAuthenticated()) {
            employee.setCreatedBy(authentication.getName());
        }

        return employeeRepository.save(employee);
    }

    @Transactional
    public Employee updatePersonalDetails(String id, Employee details) {
        Employee emp = getEmployeeById(id);
        emp.setTier(details.getTier());
        emp.setFullName(details.getFullName());
        emp.setGender(details.getGender());
        emp.setDateOfBirth(details.getDateOfBirth());
        emp.setAge(details.getAge());
        emp.setSalary(details.getSalary());
        emp.setContactNumber(details.getContactNumber());
        emp.setEmail(details.getEmail());
        emp.setCurrentAddress(details.getCurrentAddress());
        emp.setPermanentAddress(details.getPermanentAddress());
        return employeeRepository.save(emp);
    }

    @Transactional
    public List<EmergencyContact> saveEmergencyContacts(String id, List<EmergencyContact> contacts) {
        Employee emp = getEmployeeById(id);
        // Clear existing? Or append? usually clear and replace for a "save" operation on a list
        // interacting with orphanRemoval=true in Entity
        emp.getEmergencyContacts().clear();
        for (EmergencyContact contact : contacts) {
            contact.setEmployee(emp);
            emp.getEmergencyContacts().add(contact);
        }
        Employee saved = employeeRepository.save(emp);
        return saved.getEmergencyContacts();
    }

    @Transactional
    public Employee updateEmploymentDetails(String id, Employee details) {
        Employee emp = getEmployeeById(id);
        emp.setDepartment(details.getDepartment());
        emp.setDesignation(details.getDesignation());
        emp.setDateOfJoining(details.getDateOfJoining());
        emp.setWorkLocation(details.getWorkLocation());
        emp.setEmploymentType(details.getEmploymentType());
        emp.setWorkShift(details.getWorkShift());
        return employeeRepository.save(emp);
    }

    @Transactional
    public Employee updateBankDetails(String id, Employee details) {
        Employee emp = getEmployeeById(id);
        emp.setBankName(details.getBankName());
        emp.setAccountHolderName(details.getAccountHolderName());
        emp.setAccountNumber(details.getAccountNumber());
        emp.setIfscCode(details.getIfscCode());
        emp.setBranchName(details.getBranchName());
        emp.setPanNumber(details.getPanNumber());
        return employeeRepository.save(emp);
    }

    @Transactional
    public List<EmployeeDocument> saveDocuments(String id, List<EmployeeDocument> documents) {
        Employee emp = getEmployeeById(id);
        for (EmployeeDocument doc : documents) {
            doc.setEmployee(emp);
            emp.getDocuments().add(doc);
        }
        Employee saved = employeeRepository.save(emp);
        return saved.getDocuments();
    }

    @Transactional
    public Employee updateStatus(String id, boolean isActive) {
        Employee emp = getEmployeeById(id);
        emp.setActive(isActive);
        return employeeRepository.save(emp);
    }

    @Transactional
    public void deleteEmployee(String id) {
        employeeRepository.deleteById(id);
    }
}
