import { Component, ChangeDetectionStrategy, signal, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoanRecord } from '../../models/payroll.model';
import { PayrollService } from '../../services/payroll.service';

@Component({
    selector: 'app-loan-management',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './loan-management.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoanManagementComponent implements OnInit {
    private fb = inject(FormBuilder);
    private payrollService = inject(PayrollService);

    // UI Signal State
    showAdvanceForm = signal<boolean>(false);
    loans = signal<LoanRecord[]>([]);
    isLoading = signal<boolean>(false);

    advanceForm: FormGroup = this.fb.group({
        employeeId: ['', Validators.required],
        type: ['Low', Validators.required],
        amount: [0, [Validators.required, Validators.min(1)]],
        deductionType: ['Auto', Validators.required],
        autoDeductionAmount: [0]
    });

    constructor() {
        this.advanceForm.get('deductionType')?.valueChanges.subscribe(val => {
            if (val === 'Auto') {
                this.advanceForm.get('autoDeductionAmount')?.setValidators([Validators.required, Validators.min(1)]);
            } else {
                this.advanceForm.get('autoDeductionAmount')?.clearValidators();
            }
            this.advanceForm.get('autoDeductionAmount')?.updateValueAndValidity();
        });
    }

    ngOnInit() {
        this.loadData();
    }

    loadData() {
        this.isLoading.set(true);
        this.payrollService.getLoans().subscribe({
            next: (data) => {
                this.loans.set(data);
                this.isLoading.set(false);
            },
            error: (err) => {
                console.error(err);
                this.isLoading.set(false);
            }
        });
    }

    onSaveLoan() {
        if (this.advanceForm.invalid) return;

        // In real app, we would calculate / fetch details like payDays, package etc.
        // Here we mock the addition to the table
        const val = this.advanceForm.value;
        const newLoan: LoanRecord = {
            id: Math.random().toString(36).substr(2, 9),
            serialNumber: this.loans().length + 1,
            month: 'Dec 2025', // Default
            totalWorkingDays: 31,
            employeeId: val.employeeId,
            name: 'New Employee', // Mock
            department: 'General', // Mock
            payDays: 0,
            salaryPackage: 0,
            advance7To22: val.amount,
            paidAmount: 0,
            type: val.type,
            monthlyDeductionType: val.deductionType,
            autoDeductionAmount: val.autoDeductionAmount,
            isBlocked: val.deductionType === 'Block'
        };

        this.loans.update(list => [...list, newLoan]);
        this.showAdvanceForm.set(false);
        this.advanceForm.reset({ type: 'Low', deductionType: 'Auto' });
        alert('Advance/Loan Assigned Successfully');
    }

    toggleBlock(loan: LoanRecord) {
        // Toggle block status
        const updated = this.loans().map(l => {
            if (l.id === loan.id) {
                return { ...l, isBlocked: !l.isBlocked };
            }
            return l;
        });
        this.loans.set(updated);
    }
}
