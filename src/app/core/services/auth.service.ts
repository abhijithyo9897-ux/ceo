import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  isLoggedIn(): boolean {
    return true;
  }


  hasPermission(permission: string): boolean {
    return true;
  }
}
