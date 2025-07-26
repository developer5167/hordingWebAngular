import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  isLoggedIn() {
    if (sessionStorage.getItem('isLogin')) {
      return true;
    } else {
      return false;
    }
  }
}
