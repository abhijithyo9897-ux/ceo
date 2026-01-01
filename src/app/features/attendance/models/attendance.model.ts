export interface AttendanceRecord {
    id?: string;
    employeeId: string;
    employeeName: string;
    designation: string;
    avatarUrl?: string;
    status: 'Present' | 'Late' | 'Absent' | 'Half Day' | 'On Leave';
    checkInTime?: string; // HH:mm
    checkOutTime?: string; // HH:mm
    shift: string;
    notes?: string;
    isSynced?: boolean; // UI state for unsaved changes
}

export interface AttendanceFilter {
    date: string;
    shift: string;
    searchQuery: string;
}

export const SHIFTS = [
    { label: 'Morning (9 AM - 5 PM)', value: 'Morning' },
    { label: 'Evening (1 PM - 9 PM)', value: 'Evening' },
    { label: 'Night (9 PM - 5 AM)', value: 'Night' }
];

export const ATTENDANCE_STATUSES = [
    'Present',
    'Late',
    'Absent',
    'Half Day',
    'On Leave'
];
