import { Injectable, signal } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay, catchError } from 'rxjs/operators';
import { EmployeeData } from '../models/employee.model';

@Injectable({
    providedIn: 'root'
})
export class EmployeeService {
    // Mock data matching the JSON structure
    private mockData: EmployeeData = {
        employee: {
            employeeId: "EMP1001",
            fullName: "Zohaib Zameer",
            gender: "Male",
            email: "zohaib.zameer@example.com",
            contactNumber: "9876543210",
            tier: "A-z -0-9",
            referencedBy: "John Doe",
            referencedByNumber: "9876543210"
        },
        employment: {
            department: "IT",
            designation: "Senior Software Engineer",
            employmentType: "FULL_TIME"
        },
        bank: {
            aadharNumber: "123412341234",
            panNumber: "ABCDE1234F",
            bankAccountNo: "123456789012",
            ifscCode: "SBIN0001234"
        },
        emergencyContacts: [
            {
                contactName: "Ahmed Zameer",
                contactNumber: "9123456789",
                relationship: "Father"
            },
            {
                contactName: "Sara Zameer",
                contactNumber: "9988776655",
                relationship: "Spouse"
            }
        ],
        documents: [
            {
                documentType: "PHOTO",
                fileName: "photo_emp1001.jpg",
                filePath: "/uploads/employees/EMP1001/photo.jpg"
            },
            {
                documentType: "AADHAR",
                fileName: "aadhar_emp1001.pdf",
                filePath: "/uploads/employees/EMP1001/aadhar.pdf"
            }
        ]
    };

    // Simulate HTTP call
    getEmployeeData(): Observable<EmployeeData> {
        return of(this.mockData).pipe(
            delay(500), // Simulate network latency
            catchError(err => {
                console.error('Error fetching employee data', err);
                return throwError(() => new Error('Failed to fetch employee data'));
            })
        );
    }
}
