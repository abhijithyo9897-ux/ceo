import { Component, inject, Signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { EmployeeService } from '../../services/employee.service';
import { EmployeeData } from '../../models/employee.model';
import { SectionHeaderComponent } from '../../../../shared/components/section-header/section-header.component';
import { SidebarComponent } from '../../../../core/layout/sidebar/sidebar.component';
import { RecentActivityComponent } from '../recent-activity/recent-activity.component';

@Component({
  selector: 'app-employee-profile',
  standalone: true,
  imports: [CommonModule, SectionHeaderComponent, SidebarComponent, RecentActivityComponent],
  template: `
    <div class="flex min-h-screen bg-white font-sans">
      <!-- Left Sidebar -->
      <app-sidebar></app-sidebar>

      <!-- Main Content -->
      <main class="flex-1 p-8 bg-white">
        <div class="max-w-6xl mx-auto">
          <!-- Page Header -->
          <div class="flex justify-between items-start mb-10 border-b border-slate-100 pb-6">
            <div>
              <h1 class="text-2xl font-bold text-slate-800 tracking-tight">Employee Registration</h1>
              <p class="text-slate-500 mt-1 text-sm">Manage new employee records efficiently.</p>
            </div>
            <div class="avatar">
              <div class="w-10 h-10 rounded-full ring-2 ring-slate-100">
                <img src="https://daisyui.com/images/stock/photo-1534528741775-53994a69daeb.jpg" alt="Profile" />
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <!-- Form Section (8 Columns) -->
            <div class="lg:col-span-8">
              
              @if (employeeData(); as data) {
                <!-- Employee Section -->
                <app-section-header 
                  title="Personal Details" 
                  subtitle="Basic information about the employee."
                  (save)="onSave('Employee')">
                  
                  <!-- Tier Field (Top Right) -->
                  <div class="absolute top-0 right-0 mt-[-4px] mr-[120px] flex items-center gap-2">
                    <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">TIER</span>
                    <input type="text" [value]="data.employee.tier" readonly class="input input-bordered input-sm w-32 bg-white text-slate-600 border-slate-200" />
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 relative">
                    <!-- Employee ID -->
                    <div class="form-control">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Employee ID</span></label>
                      <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 text-slate-400">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                          </svg>
                        </div>
                        <input type="text" [value]="data.employee.employeeId" readonly class="input input-bordered w-full pl-10 h-11 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md" />
                      </div>
                    </div>
                    
                    <!-- Full Name -->
                    <div class="form-control">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Full Name</span></label>
                      <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 text-slate-400">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                          </svg>
                        </div>
                        <input type="text" [value]="data.employee.fullName" readonly class="input input-bordered w-full pl-10 h-11 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md" />
                      </div>
                    </div>

                    <!-- Gender -->
                    <div class="form-control">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Gender</span></label>
                      <select class="select select-bordered w-full h-11 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md font-normal" disabled>
                        <option selected>{{ data.employee.gender }}</option>
                      </select>
                    </div>

                    <!-- Date of Birth -->
                    <div class="form-control">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Date of Birth</span></label>
                      <input type="text" value="1990-05-15" readonly class="input input-bordered w-full h-11 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md" />
                      <label class="label pb-0"><span class="label-text-alt text-slate-400 text-xs">Format: YYYY-MM-DD</span></label>
                    </div>

                    <!-- Age -->
                    <div class="form-control">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Age</span></label>
                      <input type="text" value="33" readonly class="input input-bordered w-full h-11 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md" />
                    </div>

                    <!-- Contact Number -->
                    <div class="form-control">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Contact Number</span></label>
                      <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 text-slate-400">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                          </svg>
                        </div>
                        <input type="text" [value]="data.employee.contactNumber" readonly class="input input-bordered w-full pl-10 h-11 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md" />
                      </div>
                    </div>

                    <!-- Email -->
                    <div class="form-control md:col-span-2">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Email</span></label>
                      <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 text-slate-400">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                          </svg>
                        </div>
                        <input type="text" [value]="data.employee.email" readonly class="input input-bordered w-full pl-10 h-11 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md" />
                      </div>
                    </div>

                    <!-- Current Address -->
                    <div class="form-control md:col-span-2">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Current Address</span></label>
                      <textarea class="textarea textarea-bordered h-24 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md" readonly>123 Tech Park Rd, Bengaluru, Karnataka, India</textarea>
                    </div>

                    <!-- Permanent Address -->
                    <div class="form-control md:col-span-2">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Permanent Address</span></label>
                      <textarea class="textarea textarea-bordered h-24 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md" readonly>456 Innovation St, Chennai, Tamil Nadu, India</textarea>
                    </div>

                    <!-- Blood Group -->
                    <div class="form-control">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Blood Group</span></label>
                      <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 text-slate-400">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                          </svg>
                        </div>
                        <input type="text" value="A+" readonly class="input input-bordered w-full pl-10 h-11 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md" />
                      </div>
                    </div>

                    <!-- Marital Status -->
                    <div class="form-control">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Marital Status</span></label>
                      <select class="select select-bordered w-full h-11 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md font-normal" disabled>
                        <option selected>Married</option>
                      </select>
                    </div>

                    <!-- Referenced By -->
                    <div class="form-control">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Referenced By</span></label>
                      <input type="text" [value]="data.employee.referencedBy" readonly class="input input-bordered w-full h-11 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md" />
                    </div>

                    <!-- Number -->
                    <div class="form-control">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Number</span></label>
                      <input type="text" [value]="data.employee.referencedByNumber" readonly class="input input-bordered w-full h-11 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md" />
                    </div>
                  </div>
                </app-section-header>

                <!-- Emergency Contact Section -->
                <app-section-header 
                  title="Emergency Contact" 
                  subtitle="In case of emergency."
                  (save)="onSave('Emergency Contact')">
                  
                  @for (contact of data.emergencyContacts; track contact.contactNumber) {
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-6 mb-4">
                      <div class="form-control">
                        <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Contact Name</span></label>
                        <div class="relative">
                          <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 text-slate-400">
                              <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                            </svg>
                          </div>
                          <input type="text" [value]="contact.contactName" readonly class="input input-bordered w-full pl-10 h-11 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md" />
                        </div>
                      </div>
                      <div class="form-control">
                        <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Contact Number</span></label>
                        <div class="relative">
                          <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 text-slate-400">
                              <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                            </svg>
                          </div>
                          <input type="text" [value]="contact.contactNumber" readonly class="input input-bordered w-full pl-10 h-11 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md" />
                        </div>
                      </div>
                      <div class="form-control">
                        <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Relationship</span></label>
                        <div class="relative">
                          <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 text-slate-400">
                              <path stroke-linecap="round" stroke-linejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
                            </svg>
                          </div>
                          <input type="text" [value]="contact.relationship" readonly class="input input-bordered w-full pl-10 h-11 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md" />
                        </div>
                      </div>
                    </div>
                  }
                </app-section-header>

                <!-- Employment Section -->
                <app-section-header 
                  title="Employment Details" 
                  subtitle="Information related to employee's role and tenure."
                  (save)="onSave('Employment')">
                  
                  <div class="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-6">
                    <div class="form-control">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Date of Joining</span></label>
                      <input type="text" value="2020-01-20" readonly class="input input-bordered w-full h-11 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md" />
                    </div>
                    <div class="form-control">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Department</span></label>
                      <select class="select select-bordered w-full h-11 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md font-normal" disabled>
                        <option selected>{{ data.employment.department }}</option>
                      </select>
                    </div>
                    <div class="form-control">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Designation</span></label>
                      <select class="select select-bordered w-full h-11 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md font-normal" disabled>
                        <option selected>{{ data.employment.designation }}</option>
                      </select>
                    </div>
                    <div class="form-control">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Employment Type</span></label>
                      <select class="select select-bordered w-full h-11 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md font-normal" disabled>
                        <option selected>{{ data.employment.employmentType }}</option>
                      </select>
                    </div>
                    <div class="form-control">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Probation Period</span></label>
                      <select class="select select-bordered w-full h-11 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md font-normal" disabled>
                        <option selected>6 Months</option>
                      </select>
                    </div>
                    <div class="form-control">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Confirmation Date</span></label>
                      <input type="text" value="Optional" readonly class="input input-bordered w-full h-11 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md" />
                      <label class="label pb-0"><span class="label-text-alt text-slate-400 text-xs">Date of permanent employment confirmation</span></label>
                    </div>
                    <div class="form-control">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Reporting Manager</span></label>
                      <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 text-slate-400">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                          </svg>
                        </div>
                        <input type="text" value="Alice Smith" readonly class="input input-bordered w-full pl-10 h-11 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md" />
                      </div>
                    </div>
                    <div class="form-control md:col-span-2">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Qualification</span></label>
                      <input type="text" value="B.Tech in Computer Science" readonly class="input input-bordered w-full h-11 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md" />
                    </div>
                    <div class="form-control">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Experience (Years)</span></label>
                      <input type="text" value="10" readonly class="input input-bordered w-full h-11 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md" />
                    </div>
                    <div class="form-control md:col-span-2">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Previous Company</span></label>
                      <input type="text" value="Innovate Solutions Ltd." readonly class="input input-bordered w-full h-11 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md" />
                    </div>
                  </div>
                </app-section-header>

                <!-- Bank Section -->
                <app-section-header 
                  title="Bank & ID Details" 
                  subtitle="Official identification and bank account information."
                  (save)="onSave('Bank')">
                  
                  <div class="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-6">
                    <div class="form-control">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Aadhar Number</span></label>
                      <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 text-slate-400">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Zm6-10.125a1.875 1.875 0 1 1-3.75 0 1.875 1.875 0 0 1 3.75 0Zm1.294 6.336a6.721 6.721 0 0 1-3.17.789 6.721 6.721 0 0 1-3.168-.789 3.376 3.376 0 0 1 6.338 0Z" />
                          </svg>
                        </div>
                        <input type="text" [value]="data.bank.aadharNumber" readonly class="input input-bordered w-full pl-10 h-11 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md" />
                      </div>
                    </div>
                    <div class="form-control">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">PAN Number</span></label>
                      <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 text-slate-400">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />
                          </svg>
                        </div>
                        <input type="text" [value]="data.bank.panNumber" readonly class="input input-bordered w-full pl-10 h-11 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md" />
                      </div>
                    </div>
                    <div class="form-control">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Bank Account No.</span></label>
                      <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 text-slate-400">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z" />
                          </svg>
                        </div>
                        <input type="text" [value]="data.bank.bankAccountNo" readonly class="input input-bordered w-full pl-10 h-11 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md" />
                      </div>
                    </div>
                    <div class="form-control">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">IFSC Code</span></label>
                      <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 text-slate-400">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0 0 12 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75Z" />
                          </svg>
                        </div>
                        <input type="text" [value]="data.bank.ifscCode" readonly class="input input-bordered w-full pl-10 h-11 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md" />
                      </div>
                    </div>
                    <div class="form-control">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">PF Number</span></label>
                      <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 text-slate-400">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z" />
                          </svg>
                        </div>
                        <input type="text" value="PF1234567890" readonly class="input input-bordered w-full pl-10 h-11 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md" />
                      </div>
                    </div>
                    <div class="form-control">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">ESI Number</span></label>
                      <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 text-slate-400">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
                          </svg>
                        </div>
                        <input type="text" value="ES9876543210" readonly class="input input-bordered w-full pl-10 h-11 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md" />
                      </div>
                    </div>
                  </div>
                </app-section-header>

                <!-- Documents Section -->
                <app-section-header 
                  title="Documents" 
                  subtitle="Upload relevant employee documents."
                  (save)="onSave('Documents')">
                  
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                    <div class="form-control">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Photo Upload</span></label>
                      <div class="flex gap-2">
                        <input type="text" value="Upload employee photo" readonly class="input input-bordered w-full h-11 text-slate-400 bg-white border-slate-200 rounded-md" />
                        <button class="btn btn-square btn-outline border-slate-200 text-slate-500 hover:bg-slate-50 hover:border-slate-300">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    <div class="form-control">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Resume Upload</span></label>
                      <div class="flex gap-2">
                        <input type="text" value="Upload employee resume" readonly class="input input-bordered w-full h-11 text-slate-400 bg-white border-slate-200 rounded-md" />
                        <button class="btn btn-square btn-outline border-slate-200 text-slate-500 hover:bg-slate-50 hover:border-slate-300">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </app-section-header>

                <!-- Status & Exit Section -->
                <app-section-header 
                  title="Status & Exit" 
                  subtitle="Current employment status and exit details."
                  (save)="onSave('Status & Exit')">
                  
                  <div class="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-6">
                    <div class="form-control">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Status</span></label>
                      <div class="flex items-center gap-3 mt-2">
                        <input type="checkbox" class="toggle toggle-success toggle-sm" checked />
                        <span class="text-sm font-medium text-slate-700">Active</span>
                      </div>
                      <label class="label pb-0"><span class="label-text-alt text-slate-400 text-xs">Toggle to set employee status.</span></label>
                    </div>
                    <div class="form-control">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Exit Date</span></label>
                      <input type="text" value="Optional" readonly class="input input-bordered w-full h-11 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md" />
                    </div>
                    <div class="form-control">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Exit Reason</span></label>
                      <textarea class="textarea textarea-bordered h-12 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md" readonly placeholder="Reason for exit (e.g., Resignation, Termination)"></textarea>
                    </div>
                    <div class="form-control md:col-span-3">
                      <label class="label pt-0 pb-2"><span class="label-text font-medium text-slate-500 text-sm">Remarks</span></label>
                      <textarea class="textarea textarea-bordered h-24 text-slate-700 bg-white border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md" readonly>Employee shows great potential.</textarea>
                    </div>
                  </div>
                </app-section-header>

                <!-- Bottom Actions -->
                <div class="flex justify-end gap-4 mt-8 pt-6 border-t border-slate-100">
                  <button class="btn btn-ghost text-slate-500 hover:bg-slate-50">Cancel</button>
                  <button class="btn bg-slate-800 hover:bg-slate-700 text-white border-none px-8">Save Employee</button>
                </div>

              } @else {
                <div class="flex justify-center items-center h-64">
                  <span class="loading loading-spinner loading-lg text-blue-500"></span>
                </div>
              }
            </div>

            <!-- Right Sidebar (Activity) -->
            <div class="lg:col-span-4 pl-8 border-l border-slate-100">
              <app-recent-activity></app-recent-activity>
            </div>
          </div>
        </div>
      </main>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EmployeeProfileComponent {
  private employeeService = inject(EmployeeService);

  // Convert Observable to Signal
  employeeData: Signal<EmployeeData | undefined> = toSignal(this.employeeService.getEmployeeData());

  onSave(section: string) {
    console.log(`Saving ${section} section...`);
    alert(`${section} saved successfully!`);
  }
}
