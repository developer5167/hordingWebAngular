import { Component } from '@angular/core';
import { UserService } from '../services/user-service';
import { Observable } from 'rxjs';
import { TimeAgoPipe } from '../services/time-ago-pipe';
import { NgClass, NgFor, NgIf, NgStyle } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [TimeAgoPipe, NgStyle, NgClass, NgFor, NgIf],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  constructor(private _userService: UserService) {}
  dashboardCounts: any;
  dashboardRecentSubmissions: any = [];
  dashboardScreenStatus: any = [];
  loggedInUserDetails: any;
  loadingStates = {
    activeScreens: false,
    recentSubmissions: false,
    screenStatus: false,
  };
  ngOnInit(): void {
    this.getCounts();
    this.getDashboardRecentSubmissions();
    this.getScreenStatus();
    this.loadUserDetails();
  }
  loadUserDetails() {
    const loggedInUser = sessionStorage.getItem('userData') ?? '';
    const jsonObject = JSON.parse(loggedInUser);
    this.loggedInUserDetails = jsonObject;
    // console.log(this.loggedInUserDetails);
    
  }
  getCounts() {
    this.loadingStates.activeScreens = true;

    this._userService.getDashBoardData().subscribe({
      next: (res) => {
        this.dashboardCounts = res;
      },
      error: () => {
        
      },

      complete: () => {
        this.loadingStates.activeScreens = false;
      },
    });
  }
  getDashboardRecentSubmissions() {
    this.loadingStates.recentSubmissions = true;

    this._userService.getDashRecentSubmissionData().subscribe({
      next: (res) => {
        this.dashboardRecentSubmissions = res;
      },
      error: () => {},

      complete: () => {
        this.loadingStates.recentSubmissions = false;
      },
    });
  }
  getScreenStatus() {
    this.loadingStates.activeScreens = true;
    this._userService.getScreenStatus().subscribe({
      next: (res) => {
        this.dashboardScreenStatus = res;
      },
      error: (error) => {
        console.log(error);
        
      },
      complete: () => {
        this.loadingStates.activeScreens = false;
      },
    });
  }

  getStatusStyle(status: string): any {
    switch (status) {
      case 'in_review':
        return { backgroundColor: 'rgb(236, 235, 235)', color: '#000000' };
      case 'approved':
        return { backgroundColor: 'rgb(0, 205, 130)', color: '#ffffff' };
      case 'rejected':
        return { backgroundColor: 'rgb(205, 27, 0)', color: '#ffffff' };
      default:
        return {};
    }
  }

  getStatusIcon(status: string): string {
    switch (status) {
      case 'in_review':
        return 'fa-clock';
      case 'approved':
        return 'fa-circle-check';
      case 'rejected':
        return 'fa-xmark';
      default:
        return 'fa-question';
    }
  }

  getStatusLabel(status: string): string {
    if (status === 'in_review') return 'pending';
    return status.charAt(0).toUpperCase() + status.slice(1); // e.g., "approved" → "Approved"
  }
  //screen status style Design
  getScreenStatusStyle(status: string): any {
    // active, paused, offline
    switch (status) {
      case 'paused':
        return { backgroundColor: 'rgb(236, 235, 235)', color: '#000000' };
      case 'active':
        return { backgroundColor: 'rgb(0, 205, 130)', color: '#ffffff' };
      case 'offline':
        return { backgroundColor: 'rgb(205, 27, 0)', color: '#ffffff' };
      default:
        return {};
    }
  }

  getScreenStatusIcon(status: string): string {
    switch (status) {
      case 'active':
        return 'fa-play';
      case 'paused':
        return 'fa-pause';
      case 'offline':
        return 'fa-circle-exclamation';
      default:
        return 'fa-circle-exclamation';
    }
  }
}
