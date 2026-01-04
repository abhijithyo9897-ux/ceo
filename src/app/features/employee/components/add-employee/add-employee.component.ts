import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';

@Component({
    selector: 'app-add-employee',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './add-employee.component.html',
})
export class AddEmployeeComponent {
    private fb = inject(FormBuilder);
    private employeeService = inject(EmployeeService);
    private router = inject(Router);

    activeTab = signal<string>('personal');
    isLoading = signal<boolean>(false);

    employeeForm: FormGroup = this.fb.group({
        // Personal
        tier: ['T1', Validators.required],
        fullName: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        contactNumber: ['', Validators.required],
        gender: ['Male', Validators.required],
        dateOfBirth: ['', Validators.required],
        currentAddress: [''],
        permanentAddress: [''],
        bloodGroup: [''],
        maritalStatus: ['Single'],
        referencedBy: [''],
        referenceContact: [''],

        // Employment
        department: ['', Validators.required],
        designation: ['', Validators.required],
        dateOfJoining: ['', Validators.required],
        workLocation: ['Office'],
        employmentType: ['Full-Time'],
        workShift: ['General'],
        salary: [0, [Validators.required, Validators.min(0)]],
        probationPeriod: ['3 Months'],
        confirmationDate: [''],
        reportingManager: [''],
        qualification: [''],
        experienceYears: [0],
        previousCompany: [''],

        // Documents / Status
        photoUrl: [''],
        resumeUrl: [''],
        isActive: [true],
        exitDate: [''],
        exitReason: [''],

        // Bank & Statutory
        bankName: [''],
        accountNumber: [''],
        ifscCode: [''],
        panNumber: [''],
        aadharNumber: [''],
        pfNumber: [''],
        esiNumber: ['']
    });

    setTab(tab: string) {
        this.activeTab.set(tab);
    }

    onSubmit() {
        if (this.employeeForm.valid) {
            this.isLoading.set(true);
            const employeeData = this.employeeForm.value;

            // Calculate age helper
            if (employeeData.dateOfBirth) {
                const dob = new Date(employeeData.dateOfBirth);
                const ageDifMs = Date.now() - dob.getTime();
                const ageDate = new Date(ageDifMs);
                employeeData.age = Math.abs(ageDate.getUTCFullYear() - 1970);
            }

            this.employeeService.registerEmployee(employeeData).subscribe({
                next: () => {
                    this.isLoading.set(false);
                    this.router.navigate(['/employee']);
                },
                error: (err) => {
                    console.error('Error registering employee', err);
                    this.isLoading.set(false);
                }
            });
        } else {
            // Mark all as touched to show errors
            this.employeeForm.markAllAsTouched();

            // Debug: Find invalid fields
            const invalidControls = [];
            const controls = this.employeeForm.controls;
            for (const name in controls) {
                if (controls[name].invalid) {
                    invalidControls.push(name);
                }
            }
            alert('Form is invalid. Please check the following fields: ' + invalidControls.join(', '));
        }
    }
}
