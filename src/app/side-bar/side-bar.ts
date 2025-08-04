import { Component } from '@angular/core';
import { Dashboard } from '../dashboard/dashboard';
import { Router, RouterModule } from '@angular/router';
import { UserService } from '../services/user-service';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-side-bar',
  imports: [RouterModule,NgClass],
  templateUrl: './side-bar.html',
  styleUrl: './side-bar.css',
})
export class SideBar {
  constructor(private router: Router, private _userService: UserService) {}
  loggedInUserDetails: any;
  logout() {
    sessionStorage.removeItem('isLogin');
    this.router.navigate(['/']);
  }
  ngOnInit(): void {
    this.loadUserDetails();
    
  }
  loadUserDetails() {
    const loggedInUser = sessionStorage.getItem('userData') ?? '';
    const jsonObject = JSON.parse(loggedInUser);
    this.loggedInUserDetails = jsonObject;
    console.log(this.loggedInUserDetails);
  }
  getSubscriptionStatus(status: any): string {
  switch (status) {
    case 'active':
      return 'fa-solid fa-circle-check fa-lg text-success';
    case 'paused':
      return 'fa-solid fa-pause fa-lg text-warning';
    case 'expired':
      return 'fa-solid fa-circle-xmark fa-lg text-danger';
    default:
      return 'fa-regular fa-circle-question fa-lg text-muted';
  }
}

}
