import { Routes } from '@angular/router';
import { EmployeeProfileComponent } from './features/employee/components/employee-profile/employee-profile.component';

export const routes: Routes = [
    { path: '', redirectTo: 'employee', pathMatch: 'full' },
    { path: 'employee', component: EmployeeProfileComponent }
];
