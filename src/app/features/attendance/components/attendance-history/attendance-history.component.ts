import { Component, ChangeDetectionStrategy, inject, signal, effect } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AttendanceService } from '../../services/attendance.service';
import { AttendanceRecord } from '../../models/attendance.model';

@Component({
    selector: 'app-attendance-history',
    standalone: true,
    imports: [FormsModule, DatePipe],
    templateUrl: './attendance-history.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class AttendanceHistoryComponent {
    private attendanceService = inject(AttendanceService);

    // Filters
    startDate = signal<string>(this.getStartOfMonth());
    endDate = signal<string>(new Date().toISOString().split('T')[0]);
    searchQuery = signal<string>('');

    // Data
    isLoading = signal<boolean>(false);
    records = signal<AttendanceRecord[]>([]);

    constructor() {
        effect(() => {
            this.loadData();
        });
    }

    getStartOfMonth(): string {
        const date = new Date();
        return new Date(date.getFullYear(), date.getMonth(), 1).toISOString().split('T')[0];
    }

    onSearch(event: Event) {
        this.searchQuery.set((event.target as HTMLInputElement).value);
    }

    onDateChange(type: 'start' | 'end', event: Event) {
        const val = (event.target as HTMLInputElement).value;
        if (type === 'start') this.startDate.set(val);
        else this.endDate.set(val);
    }

    loadData() {
        this.isLoading.set(true);
        this.attendanceService.getHistory(this.startDate(), this.endDate(), this.searchQuery()).subscribe({
            next: (data) => {
                this.records.set(data);
                this.isLoading.set(false);
            },
            error: (err) => {
                console.error(err);
                this.isLoading.set(false);
            }
        });
    }
}
