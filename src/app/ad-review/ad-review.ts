import { Component, NgModule } from '@angular/core';
import { UserService } from '../services/user-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ad-review',
  imports: [CommonModule],
  templateUrl: './ad-review.html',
  styleUrl: './ad-review.css',
})
export class AdReview {
  tempList: any;
  dummyListForPendingAds: any;
  dummyListForApprovedAds: any;
  dummyListForRejectedAds: any;
  constructor(private _userService: UserService) {}
  loadingStates = {
    counts: false,
    adReviewData: false,
    approveAdStatus: false,
  };
  activeTab = 'PendingReviews';

  tabs = [
    { id: 'PendingReviews', label: 'Pending Reviews', disabled: false },
    { id: 'Approved', label: 'Approved', disabled: false },
    { id: 'Rejected', label: 'Rejected', disabled: false },
  ];

  selectTab(tabId: string) {
    const tab = this.tabs.find((t) => t.id === tabId);
    if (!tab?.disabled) {
      this.activeTab = tabId;
    }
  }

  adReviewCounts: any;
  adReviewData: any;
  ngOnInit() {
    this.getAdReviewCounts();
    this.getAdreViewData();
  }

  getAdReviewCounts() {
    this.loadingStates.counts = true;
    this._userService.getAdReviewCounts().subscribe({
      next: (res) => {
        this.adReviewCounts = res;
        console.log(res);
      },
      error: () => {
        this.loadingStates.counts = false;
      },
      complete: () => {
        this.loadingStates.counts = false;
      },
    });
  }
  getAdreViewData() {
    this.loadingStates.adReviewData = true;
    this._userService.getAdreviewData().subscribe({
      next: (res) => {
        this.adReviewData = res;
        this.dummyListForPendingAds = res.pendingAds;
        this.dummyListForApprovedAds = res.approvedAds;
        this.dummyListForRejectedAds = res.rejected;
        console.log(res);
      },
      error: () => {
        this.loadingStates.counts = false;
      },
      complete: () => {
        this.loadingStates.counts = false;
      },
    });
  }
  getApprovedCount() {
    if (
      this.adReviewCounts != undefined &&
      this.adReviewCounts.approvedToday.length > 0
    ) {
      console.log(this.adReviewCounts);
      return this.adReviewCounts.approvedToday.filter(
        (item: any) => item.status == 'approved'
      )[0].count;
    } else {
      return '0';
    }
  }
  filterPendingAds(event: any): void {
    debugger;
    console.log(event.target.value);
    this.dummyListForPendingAds = this.adReviewData.pendingAds.filter(
      (item: any) =>
        item.title.toUpperCase().includes(event.target.value.toUpperCase())
    );
  }
  filterApprovedAds(event: any): void {
    debugger;
    console.log(event.target.value);
    this.dummyListForApprovedAds = this.adReviewData.approvedAds.filter(
      (item: any) =>
        item.title.toUpperCase().includes(event.target.value.toUpperCase())
    );
  }
  filterRejectedAds(event: any): void {
    debugger;
    console.log(event.target.value);
    this.dummyListForRejectedAds = this.adReviewData.rejected.filter(
      (item: any) =>
        item.title.toUpperCase().includes(event.target.value.toUpperCase())
    );
  }
  confirmDialog(ad_id:any,status:any) {debugger
    const isConfirmed = window.confirm(`Do you want to ${status=='rejected'?'reject':'approve'}?`);
    if (isConfirmed) {
      this.loadingStates.approveAdStatus=true
      console.log('confirmed');
      this._userService.postAdStatus(ad_id,status).subscribe({
        next: (res) => {
          this.adReviewCounts = res;
          this.getAdreViewData()
          console.log(res);
        },
        error: () => {
          this.loadingStates.approveAdStatus=false
        },
        complete: () => {
          this.loadingStates.approveAdStatus=false
        },
      });
    } else {
      console.log('not Confirmed');
    }
  }

}
