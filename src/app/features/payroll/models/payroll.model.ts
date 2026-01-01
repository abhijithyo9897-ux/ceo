export type SalaryTier = 'Tier A' | 'Tier 1' | 'Tier 2' | 'Tier 3' | 'Tier 4';

export interface SalaryStructure {
    basicSalary: number; // For Tier A, this is default
    dailyRate?: number; // Calculated or fixed
    hourlyRate?: number; // Calculated or fixed
}

export interface LoanRecord {
    id: string;
    employeeId: string;
    type: 'Heavy' | 'Low'; // Heavy (Staff Advance), Low (Salary Advance)
    totalAmount: number;
    amountPaid: number;
    monthlyDeductionType: 'Auto' | 'Block';
    autoDeductionAmount?: number;
    isBlocked: boolean; // If Blocked, notified on employee
    issuedDate: string;
}

export interface SalarySheetRecord {
    sNo: number; // Sr No
    id: string;
    employeeName: string;

    // Time Data
    overTimeHours: number; // Over time Hours
    overTimeDays: number; // Over time Day
    pDays: number; // PDays

    // Earnings
    salaryPackage: number;
    basicSalary: number;
    overTimeAmount: number; // Over Time
    rewardAmount: number;
    prevMonthDiff: number; // us Month Sallary Diff ?? (Image text cut off, likely 'Previous Month Salary Diff')

    grossSalary: number;

    // Deductions
    loanInstallment: number;
    advanceSalary: number; // Advance Salary
    shortTimeAmount: number; // SHORT TIME AMOUNT
    chqAmount: number; // Chq Amount no1
    form7To22: number; // Form 7 To 22 (Advance)
    epf: number;
    esi: number;

    totalDeduction: number;
    cash: number; // Cash (Final Net)
}

export const SALARY_TIERS = [
    { label: 'Tier A - Default Salary', value: 'Tier A' },
    { label: 'Tier 1 - 7th of Month Salary', value: 'Tier 1' },
    { label: 'Tier 2 - 7th & 22nd (Salary + Advance)', value: 'Tier 2' },
    { label: 'Tier 3 - 7th & 22nd (Salary + Advance + OT)', value: 'Tier 3' },
    { label: 'Tier 4 - Daily/Weekly', value: 'Tier 4' }
];
