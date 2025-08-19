import { Component } from '@angular/core';
import { UserService } from '../services/user-service';
import { CommonModule, TitleCasePipe } from '@angular/common';
import { FormGroup, FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { FloatLabel } from 'primeng/floatlabel';

@Component({
  selector: 'app-screen-management',
  imports: [CommonModule, TitleCasePipe, FormsModule,ButtonModule,InputTextModule,FloatLabel],
  templateUrl: './screen-management.html',
  styleUrl: './screen-management.css',
})
export class ScreenManagement {
  constructor(
    private _userService: UserService,
  ) {}
  inputValue: string = '';

  screenManagementCounts: any;
  getAllScreensData: any;
  clickedItem: any;
  videoUrl: any;
  tempList: any;
  dummyList: any;
  selectedMedia: any;
  loadingStates = {
    counts: false,
    screensData: false,
    reload: false,
    saveDeviceLoader: false,
    deleteDevice: false,
  };
  ngOnInit(): void {
    this.getScreenCount();
    this.getScreensData();
  }
  getScreenCount() {
    this.loadingStates.counts = true;
    this._userService.getScreenManagementCounts().subscribe({
      next: (res) => {
        this.screenManagementCounts = res;
      },
      error: () => {
        this.loadingStates.counts = false;
      },
      complete: () => {
        this.loadingStates.counts = false;
      },
    });
  }
  getScreensData() {
    this.loadingStates.screensData = true;
    this._userService.getAllScreensData().subscribe({
      next: (res) => {
        this.getAllScreensData = res;
        this.dummyList = res;
        console.log(this.getAllScreensData);
      },
      error: () => {
        this.loadingStates.screensData = false;
      },
      complete: () => {
        this.loadingStates.screensData = false;
      },
    });
  }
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
  setSelectedMedia(ad: any) {
    this.selectedMedia = ad;
    this.videoUrl = 'https://cdn.pixabay.com/video/2025/06/24/287510_tiny.mp4';
    window.open(this.videoUrl, '_blank', 'noopener');
  }
  getScreenStatusIcon(status: string): string {
    status = status.toLowerCase();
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
  getMainActionText(status: string): string {
    status = status.toLowerCase();
    switch (status) {
      case 'active':
        return 'Pause';
      case 'pause':
        return 'Resume';
      case 'offline':
        return 'Connect';
      default:
        return '';
    }
  }

  emergencyMode(status: any): string {
    console.log('dd' + status);
    switch (status) {
      case true:
        return 'Emergency Mode';
      case false:
        return 'Standard Mode';
      default:
        return '';
    }
  }
  emergencyModeText(status: any): string {
    switch (status) {
      case true:
        return 'Enable Emergency Mode';
      case false:
        return 'Enable Standard Mode';
      default:
        return '';
    }
  }
  getButtonMode(item: any) {
    if (item) {
      return 'btn btn-success btn-sm';
    } else {
      return 'btn btn-danger btn-sm';
    }
  }
  getIcon(status: string): string {
    status = status.toLowerCase();
    switch (status) {
      case 'active':
        return 'fa-pause';
      case 'pause':
        return 'fa-play';
      case 'offline':
        return 'fa-circle-exclamation'; // Replace with actual class
      default:
        return '';
    }
  }
  shouldShowDisconnect(status: string): boolean {
    status = status.toLowerCase();
    return status === 'active' || status === 'pause';
  }
  shouldShowPauseActive(status: string): boolean {
    status = status.toLowerCase();
    return status !== 'offline';
  }
  checkAndHide(status: any): boolean {
    if (status === 'not started') {
      return false;
    } else {
      return true;
    }
  }
  // Handle main action click (optional)
  handleMainAction(device_id: string, label: String): void {
    console.log(label);
    label = label.toLowerCase();
    if (label == 'resume') {
      label = 'active';
    }

    this._userService.postDeviceAction(device_id, label).subscribe({
      next: () => {
        this.checkDeviceStatus(device_id);
      },
      error: () => {
        this.loadingStates.screensData = false;
      },
      complete: () => {
        this.loadingStates.screensData = false;
      },
    });
  }
  checkDeviceStatus(id: any) {
    this.loadingStates.reload = true;
    this._userService.checkDeviceStatus(id).subscribe({
      next: (res) => {
        const index = this.getAllScreensData.findIndex(
          (d: any) => d.device_id === res.device_id
        );
        if (index !== -1) {
          this.getAllScreensData[index] = res;
        } else {
          this.getAllScreensData.push(res);
        }
        this.loadingStates.reload = false;
      },
      error: () => {
        this.loadingStates.reload = false;
      },
      complete: () => {
        this.loadingStates.reload = false;
      },
    });
  }

  disconnectDevice(device_id: any, mode: any): void {
    this._userService.enableEmergencyMode(device_id, !mode).subscribe({
      next: () => {
        this.checkDeviceStatus(device_id);
      },
      error: () => {
        this.loadingStates.screensData = false;
      },
      complete: () => {
        this.loadingStates.screensData = false;
      },
    });
  }
  closeModel(): void {
    this.clickedItem = {};
    // Perform disconnect logic here
  }
  bindClickedItem(item: any): void {
    debugger;
    this.clickedItem = item;
    this.videoUrl = 'https://cdn.pixabay.com/video/2025/07/22/292827_large.mp4';
  }
  deleteDevice(item: any): void {
    this.loadingStates.deleteDevice = true;
    this._userService.deleteDevice(item.device_id).subscribe({
      next: () => {
        this.loadingStates.deleteDevice = false;
        this.getScreensData()
      },
      error: () => {
        this.loadingStates.deleteDevice = false;
      },
      complete: () => {
        this.loadingStates.deleteDevice = false;
      },
    });
  }

  filterDevices(event: any): void {
    console.log(event.target.value);
    this.tempList = this.getAllScreensData.filter((item: any) =>
      item.device_name.toUpperCase().includes(event.target.value.toUpperCase())
    );
    this.dummyList = this.tempList;
  }
  saveDevice() {
    this.loadingStates.saveDeviceLoader = true;
    console.log('Entered Value:', this.inputValue);
    if (this.inputValue.length == 0) {
      
      return;
    } else {
      console.log('Entered Value ww:', this.inputValue);
      this._userService.saveDevice(this.inputValue).subscribe({
        next: () => {
          this.inputValue=''
          this.getScreensData();
        },
        error: () => {},
        complete: () => {},
      });
      // const modalEl = document.getElementById('openAddScreenModel');
      // const modalInstance = bootstrap.Modal.getInstance(modalEl);
      // modalInstance.clohide();
    }
  }
}
