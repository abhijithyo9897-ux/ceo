import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoanRecord } from '../../models/payroll.model';

@Component({
    selector: 'app-loan-management',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './loan-management.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoanManagementComponent {
    // UI Signal State
    showAdvanceForm = signal<boolean>(false);
    loans = signal<LoanRecord[]>([
        // Mock Data based on image
        { id: '1', employeeId: 'EMP001', type: 'Heavy', totalAmount: 5000, amountPaid: 0, monthlyDeductionType: 'Auto', autoDeductionAmount: 500, isBlocked: false, issuedDate: '2025-01-01' },
        { id: '2', employeeId: 'EMP002', type: 'Low', totalAmount: 3500, amountPaid: 500, monthlyDeductionType: 'Block', isBlocked: true, issuedDate: '2025-01-10' }
    ]);

    advanceForm: FormGroup;

    constructor(private fb: FormBuilder) {
        this.advanceForm = this.fb.group({
            employeeId: ['', Validators.required],
            type: ['Low', Validators.required], // Heavy or Low
            amount: [0, [Validators.required, Validators.min(1)]],
            deductionType: ['Auto', Validators.required], // Auto or Block
            autoDeductionAmount: [0]
        });

        // Validation logic for Auto Amount
        this.advanceForm.get('deductionType')?.valueChanges.subscribe(val => {
            if (val === 'Auto') {
                this.advanceForm.get('autoDeductionAmount')?.setValidators([Validators.required, Validators.min(1)]);
            } else {
                this.advanceForm.get('autoDeductionAmount')?.clearValidators();
            }
            this.advanceForm.get('autoDeductionAmount')?.updateValueAndValidity();
        });
    }

    onSaveLoan() {
        if (this.advanceForm.invalid) return;

        const val = this.advanceForm.value;
        const newLoan: LoanRecord = {
            id: Math.random().toString(36).substr(2, 9),
            employeeId: val.employeeId,
            type: val.type,
            totalAmount: val.amount,
            amountPaid: 0,
            monthlyDeductionType: val.deductionType,
            autoDeductionAmount: val.autoDeductionAmount,
            isBlocked: val.deductionType === 'Block',
            issuedDate: new Date().toISOString().split('T')[0]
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
