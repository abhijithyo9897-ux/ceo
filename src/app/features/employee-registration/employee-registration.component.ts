import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormArray, ReactiveFormsModule } from '@angular/forms';
import { EmployeeService } from '../../core/services/employee.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-registration',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './employee-registration.component.html',
  styleUrl: './employee-registration.component.scss'
})
export class EmployeeRegistrationComponent {

  form: FormGroup;

  constructor(private fb: FormBuilder, private service: EmployeeService) {
    this.form = this.fb.group({
      employee: this.fb.group({
        employeeId: ['', Validators.required],
        fullName: ['', Validators.required],
        gender: [''],
        email: [''],
        contactNumber: ['']
      }),
      employment: this.fb.group({
        department: [''],
        designation: [''],
        employmentType: ['']
      }),
      bank: this.fb.group({
        aadharNumber: [''],
        panNumber: [''],
        bankAccountNo: [''],
        ifscCode: ['']
      }),
      emergencyContacts: this.fb.array([
        this.createEmergencyContact()
      ]),
      documents: this.fb.array([])
    });
  }

  createEmergencyContact() {
    return this.fb.group({
      contactName: [''],
      contactNumber: [''],
      relationship: ['']
    });
  }

  get emergencyContacts() {
    return this.form.get('emergencyContacts') as FormArray;
  }

  submit() {
    if (this.form.invalid) return;

    this.service.registerEmployee(this.form.value)
      .subscribe({
        next: () => alert('Employee Registered Successfully'),
        error: err => alert(err.error?.message || 'Error occurred')
      });
  }
}
