import { Component, ChangeDetectionStrategy, inject, signal, effect } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, FormControl, FormArray } from '@angular/forms';
import { AttendanceService } from '../../services/attendance.service';
import { AttendanceRecord, SHIFTS, ATTENDANCE_STATUSES } from '../../models/attendance.model';
import { SectionHeaderComponent } from '../../../../shared/components/section-header/section-header.component'; // Hypothetical shared component use or we build local header

@Component({
    selector: 'app-attendance-marking',
    standalone: true,
    imports: [CommonModule, FormsModule, ReactiveFormsModule, DatePipe], // Add dependencies
    templateUrl: './attendance-marking.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class AttendanceMarkingComponent {
    private attendanceService = inject(AttendanceService);
    private fb = inject(FormBuilder);

    // Filter State
    currentDate = signal<string>(new Date().toISOString().split('T')[0]);
    currentShift = signal<string>('Morning');
    searchQuery = signal<string>('');

    // Data State
    isLoading = signal<boolean>(false);
    employees = signal<AttendanceRecord[]>([]);

    // Constants for Template
    shifts = SHIFTS;
    statuses = ATTENDANCE_STATUSES;

    // Form for simpler handling of multiple rows
    attendanceForm: FormGroup = this.fb.group({
        rows: this.fb.array([])
    });

    constructor() {
        // React to filter changes
        effect(() => {
            this.loadData();
        });
    }

    get rows(): FormArray {
        return this.attendanceForm.get('rows') as FormArray;
    }

    loadData() {
        this.isLoading.set(true);
        this.attendanceService.getAttendance({
            date: this.currentDate(),
            shift: this.currentShift(),
            searchQuery: this.searchQuery()
        }).subscribe({
            next: (data) => {
                this.employees.set(data);
                this.initForm(data);
                this.isLoading.set(false);
            },
            error: (err) => {
                console.error(err);
                this.isLoading.set(false);
                // For demo/dev purposes if API fails, ignore or mock
                // this.mockData(); 
            }
        });
    }

    initForm(data: AttendanceRecord[]) {
        this.rows.clear();
        data.forEach(emp => {
            const group = this.fb.group({
                id: [emp.id],
                employeeId: [emp.employeeId],
                employeeName: [emp.employeeName],
                designation: [emp.designation],
                avatarUrl: [emp.avatarUrl],
                status: [emp.status],
                checkInTime: [emp.checkInTime],
                checkOutTime: [emp.checkOutTime],
                shift: [emp.shift],
                notes: [emp.notes],
                isDirty: [false] // tracking changes
            });

            // Watch for changes to mark as dirty
            group.valueChanges.subscribe(() => {
                if (!group.get('isDirty')?.value) {
                    group.patchValue({ isDirty: true }, { emitEvent: false });
                }
            });

            this.rows.push(group);
        });
    }

    saveAll() {
        if (this.attendanceForm.invalid) {
            alert('Please check invalid fields');
            return;
        }

        const formValue = this.attendanceForm.getRawValue();
        const changedRows = formValue.rows.filter((r: any) => r.isDirty);

        if (changedRows.length === 0) {
            alert('No changes to save.');
            return;
        }

        this.isLoading.set(true);
        // Map back to model if needed, or send as is
        this.attendanceService.saveAttendance(changedRows).subscribe({
            next: () => {
                alert('Attendance saved successfully!');
                this.loadData(); // refresh
            },
            error: (err) => {
                console.error(err);
                alert('Failed to save changes.');
                this.isLoading.set(false);
            }
        });
    }

    onDateChange(event: Event) {
        const val = (event.target as HTMLInputElement).value;
        this.currentDate.set(val);
    }

    onShiftChange(event: Event) {
        const val = (event.target as HTMLSelectElement).value;
        this.currentShift.set(val);
    }

    onSearch(event: Event) {
        const val = (event.target as HTMLInputElement).value;
        this.searchQuery.set(val);
    }
}
