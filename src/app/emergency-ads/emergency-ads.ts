import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { UserService } from '../services/user-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-emergency-ads',
  imports: [CommonModule, FormsModule],
  templateUrl: './emergency-ads.html',
  styleUrl: './emergency-ads.css',
})
export class EmergencyAds {
  constructor(private _userService: UserService) { }
  loadingStatus = {
    deviceLoading: false,
    emergencySearching: false,
    changeEmergencyAdStatus: false,
  };
  devicesList = [
    {
      id: '29759595-e68c-463c-ac92-4d0adcf5d227',
      client_id: '7a8ebf2f-f5cc-46fd-aac4-2940ada82812',
      device_name: 'DID-1234',
      location: 'City Mall, Pune',
      status: 'active',
      registered_at: '2025-07-31T10:28:02.371Z',
      emergency_mode: false,
    },
  ];
  adsList: any
  query = '';

  showSuggestions = false;
  activeIndex = -1;
  filtered = [...this.devicesList];

  ngOnInit() {
    this.getDevices();
  }
  filterSuggestions() {
    const q = this.query.toLowerCase();
    this.filtered = this.devicesList
      .filter(
        (d) =>
          d.device_name.toLowerCase().includes(q) ||
          d.location.toLowerCase().includes(q) ||
          d.status.toLowerCase().includes(q)
      )
      .slice(0, 8);
    this.showSuggestions = true;
    this.activeIndex = -1;
  }
  pickSuggestion(index: number) {
    this.query = this.filtered[index].device_name;
    var id = this.filtered[index].id;
    console.log(id);
    this.showSuggestions = false;
    this.searchEmergencyAd(id);
  }

  toggleSuggestions() {
    this.showSuggestions = !this.showSuggestions;
    if (this.showSuggestions && !this.query) {
      this.filtered = this.devicesList.slice(0, 8);
    }
  }
  openSuggestions() {
    if (!this.query) {
      this.filtered = this.devicesList.slice(0, 8);
    }
    this.showSuggestions = true;
  }

  onKeyDown(event: KeyboardEvent) {
    if (!this.showSuggestions) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.activeIndex = (this.activeIndex + 1) % this.filtered.length;
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.activeIndex =
        (this.activeIndex - 1 + this.filtered.length) % this.filtered.length;
    } else if (event.key === 'Enter') {
      if (this.activeIndex >= 0) {
        this.pickSuggestion(this.activeIndex);
      }
    } else if (event.key === 'Escape') {
      this.showSuggestions = false;
    }
  }

  getDevices() {
    this.loadingStatus.deviceLoading = true;
    this._userService.getDevices().subscribe({
      next: (result: any) => {
        this.loadingStatus.deviceLoading = false;
        this.devicesList = result;
      },
      error: () => {
        this.loadingStatus.deviceLoading = false;
      },
      complete: () => {
        this.loadingStatus.deviceLoading = false;
      },
    });
  }
  searchEmergencyAd(id: any) {
    this.loadingStatus.emergencySearching = true;
    this._userService.getEmergencyAds(id).subscribe({
      next: (result: any) => {
        this.loadingStatus.deviceLoading = false;
        this.adsList = result;
      },
      error: () => {
        this.loadingStatus.deviceLoading = false;
      },
      complete: () => {
        this.loadingStatus.deviceLoading = false;
      },
    });
  }
  checkStatusAndUpdate(status: any, ad_id: any) {debugger
    this.loadingStatus.changeEmergencyAdStatus = true;
    this._userService.updateEmergencyAdStatus(ad_id, !status).subscribe({
      next: (result: any) => {
        const index = this.adsList.findIndex(
          (d: any) => d.id === result.id
        );
        console.log(index+"  "+this.adsList[index] +"  "+result);
        
        if (index !== -1) {
          this.adsList[index] = result;
        } else {
          this.adsList.push(result);
        }
        this.loadingStatus.changeEmergencyAdStatus = false;
      },
      error: () => {
        this.loadingStatus.changeEmergencyAdStatus = false;

      },
      complete: () => {
        this.loadingStatus.changeEmergencyAdStatus = false;
      },
    });

  }
}
