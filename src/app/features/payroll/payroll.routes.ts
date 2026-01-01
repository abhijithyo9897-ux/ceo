import { Routes } from '@angular/router';

export const PAYROLL_ROUTES: Routes = [
    {
        path: 'salary-sheet',
        loadComponent: () => import('./components/salary-sheet/salary-sheet.component').then(m => m.SalarySheetComponent)
    },
    {
        path: 'loan-management',
        loadComponent: () => import('./components/loan-management/loan-management.component').then(m => m.LoanManagementComponent)
    }
];
