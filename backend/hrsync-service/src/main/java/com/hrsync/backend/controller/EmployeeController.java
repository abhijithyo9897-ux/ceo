package com.hrsync.backend.controller;

import com.hrsync.backend.model.Employee;
import com.hrsync.backend.model.EmergencyContact;
import com.hrsync.backend.model.EmployeeDocument;
import com.hrsync.backend.service.EmployeeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class EmployeeController {

    private final EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    // --- Standard CRUD Endpoint (plural) ---

    @GetMapping("/employees")
    public ResponseEntity<List<Employee>> getAllEmployees() {
        return ResponseEntity.ok(employeeService.getAllEmployees());
    }

    @GetMapping("/employees/{id}")
    public ResponseEntity<Employee> getEmployeeById(@PathVariable String id) {
        return ResponseEntity.ok(employeeService.getEmployeeById(id));
    }

    @PostMapping("/employees/register")
    public ResponseEntity<Employee> registerEmployee(@RequestBody Employee employee) {
        return ResponseEntity.ok(employeeService.registerEmployee(employee));
    }

    @DeleteMapping("/employees/{id}")
    public ResponseEntity<Void> deleteEmployee(@PathVariable String id) {
        employeeService.deleteEmployee(id);
        return ResponseEntity.noContent().build();
    }

    // --- Modular Update Endpoints (singular /employee or specific) ---

    @GetMapping("/employee/getNextEmpId")
    public ResponseEntity<String> getNextEmpId(@RequestParam String tier) {
        return ResponseEntity.ok(employeeService.getNextEmpId(tier));
    }

    @PostMapping("/employee/personalDetails")
    public ResponseEntity<Employee> updatePersonalDetails(@RequestParam String id, @RequestBody Employee details) {
        return ResponseEntity.ok(employeeService.updatePersonalDetails(id, details));
    }

    @PostMapping("/employee/emergencyContact")
    public ResponseEntity<List<EmergencyContact>> saveEmergencyContacts(@RequestParam String id, @RequestBody List<EmergencyContact> contacts) {
        return ResponseEntity.ok(employeeService.saveEmergencyContacts(id, contacts));
    }

    @PostMapping("/employee/employmentDetails")
    public ResponseEntity<Employee> updateEmploymentDetails(@RequestParam String id, @RequestBody Employee details) {
        return ResponseEntity.ok(employeeService.updateEmploymentDetails(id, details));
    }

    @PostMapping("/employee/bankDetails")
    public ResponseEntity<Employee> updateBankDetails(@RequestParam String id, @RequestBody Employee details) {
        return ResponseEntity.ok(employeeService.updateBankDetails(id, details));
    }

    @PostMapping("/employee/documents")
    public ResponseEntity<List<EmployeeDocument>> saveDocuments(@RequestParam String id, @RequestBody List<EmployeeDocument> documents) {
        return ResponseEntity.ok(employeeService.saveDocuments(id, documents));
    }

    @PostMapping("/employee/status")
    public ResponseEntity<Employee> updateStatus(@RequestParam String id, @RequestBody Map<String, Boolean> status) {
        return ResponseEntity.ok(employeeService.updateStatus(id, status.get("active")));
    }
}
