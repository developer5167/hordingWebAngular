import { Component } from '@angular/core';
import { UserService } from '../services/user-service';
import { NgClass, NgFor, NgIf, NgStyle, TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-screen-management',
  imports: [NgIf, NgFor, NgClass, TitleCasePipe],
  templateUrl: './screen-management.html',
  styleUrl: './screen-management.css',
})
export class ScreenManagement {
  constructor(private _userService: UserService) {}
  screenManagementCounts: any;
  getAllScreensData: any;
  clickedItem: any;
  videoUrl: any;
  tempList: any;
  dummyList: any;

  loadingStates = {
    counts: false,
    screensData: false,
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
        this.dummyList = res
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
  getMainActionText(status: string): string {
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
  getIcon(status: string): string {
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
    return status === 'active' || status === 'pause';
  }

  // Handle main action click (optional)
  handleMainAction(status: string,label:String): void {
    
  console.log(label);
  
  if(label=='paused'){

  }
  if(label=='active'){

  }

    console.log('Main action for status:', status);
    // Perform pause/resume/connect logic here
  }

  disconnectDevice(device: any): void {
    console.log('Disconnecting:', device.device_id);
    // Perform disconnect logic here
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

  filterDevices(event: any): void {
    console.log(event.target.value);
    this.tempList = this.getAllScreensData.filter((item: any) =>
        item.device_name
          .toUpperCase()
          .includes(event.target.value.toUpperCase())
      );
    this.dummyList = this.tempList;
  }
}
