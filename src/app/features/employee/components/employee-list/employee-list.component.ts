import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';

@Component({
    selector: 'app-employee-list',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './employee-list.component.html',
})
export class EmployeeListComponent {
    private employeeService = inject(EmployeeService);
    private router = inject(Router);

    employees = signal<any[]>([]);
    isLoading = signal<boolean>(true);

    constructor() {
        this.loadEmployees();
    }

    loadEmployees() {
        this.isLoading.set(true);
        this.employeeService.getAllEmployees().subscribe({
            next: (data) => {
                this.employees.set(data);
                this.isLoading.set(false);
            },
            error: (err) => {
                console.error('Failed to load employees', err);
                this.isLoading.set(false);
            }
        });
    }

    onAddEmployee() {
        this.router.navigate(['/employee/register']);
    }

    onEditEmployee(id: string) {
        this.router.navigate(['/employee/edit', id]);
    }
}
