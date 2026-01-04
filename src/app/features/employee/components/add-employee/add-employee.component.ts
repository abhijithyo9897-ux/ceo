import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';

@Component({
    selector: 'app-add-employee',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './add-employee.component.html',
})
export class AddEmployeeComponent implements OnInit {
    private fb = inject(FormBuilder);
    private employeeService = inject(EmployeeService);
    private router = inject(Router);
    private route = inject(ActivatedRoute);

    activeTab = signal<string>('personal');
    isLoading = signal<boolean>(false);
    isEditMode = signal<boolean>(false);
    currentEmployeeId: string | null = null;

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

    ngOnInit() {
        this.route.paramMap.subscribe(params => {
            const id = params.get('id');
            if (id) {
                this.isEditMode.set(true);
                this.currentEmployeeId = id;
                this.loadEmployee(id);
            }
        });
    }

    loadEmployee(id: string) {
        this.isLoading.set(true);
        this.employeeService.getEmployeeById(id).subscribe({
            next: (data) => {
                this.employeeForm.patchValue(data);
                this.isLoading.set(false);
            },
            error: (err) => {
                console.error('Error loading employee', err);
                this.isLoading.set(false);
                // Optional: navigate back or show error
            }
        });
    }

    setTab(tab: string) {
        this.activeTab.set(tab);
    }

    onSubmit() {
        if (this.employeeForm.valid) {
            this.isLoading.set(true);
            const employeeData = this.employeeForm.value;

            // Include ID for update
            if (this.isEditMode() && this.currentEmployeeId) {
                employeeData.employeeId = this.currentEmployeeId;
            }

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
                    console.error('Error saving employee', err);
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
