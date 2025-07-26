import { CanActivateFn } from '@angular/router';
// src/app/auth.guard.ts
import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { AuthService } from './services/auth-service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): boolean {
    if (this.authService.isLoggedIn()) { 
      return true;
    } else {
      this.router.navigate(['/login']); // Redirect to login page
      return false;
    }
  }
}
export const authGuard: CanActivateFn = (route, state) => {
  return true;
};
