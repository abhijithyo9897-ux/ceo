import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs'; // mocking for now if backend not ready, but will use http
import { AttendanceRecord, AttendanceFilter } from '../models/attendance.model';

@Injectable({
    providedIn: 'root'
})
export class AttendanceService {
    private http = inject(HttpClient);
    private apiUrl = 'http://localhost:8080/api/attendance'; // Adjust base URL as needed

    // Fetch attendance for a specific day and shift
    getAttendance(filter: AttendanceFilter): Observable<AttendanceRecord[]> {
        // Construct query params
        const params: any = {
            date: filter.date,
            shift: filter.shift
        };
        if (filter.searchQuery) {
            params.search = filter.searchQuery;
        }
        return this.http.get<AttendanceRecord[]>(`${this.apiUrl}/daily`, { params });
    }

    // Save all changes (bulk update or single update list)
    saveAttendance(records: AttendanceRecord[]): Observable<any> {
        return this.http.post(`${this.apiUrl}/save-daily`, records);
    }
}
