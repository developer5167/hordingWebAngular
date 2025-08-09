import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private http: HttpClient) {}
  apiUrl: string = 'http://localhost:4000';

  getDataWithHeaders(): any {
    const userData = sessionStorage.getItem('userData') ?? '{}';
    const jsonObject = JSON.parse(userData);
    const token = jsonObject.token;
    const clientId = jsonObject.client_id;

    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      client_id: clientId == undefined ? '' : clientId,
      domain: 'example.com',
    });
    return headers;
  }
  loginUser(data: any): Observable<any> {
    return this.http.post(this.apiUrl + '/login', data, {
      headers: this.getDataWithHeaders(),
    });
  }
  getDashBoardData(): Observable<any> {
    return this.http.get(this.apiUrl + '/getAdminDashboardCounts', {
      headers: this.getDataWithHeaders(),
    });
  }
  getDashRecentSubmissionData(): Observable<any> {
    return this.http.get(this.apiUrl + '/getRecentAdSubmission', {
      headers: this.getDataWithHeaders(),
    });
  }
  getScreenStatus(): Observable<any> {
    return this.http.get(this.apiUrl + '/getScreenStatus', {
      headers: this.getDataWithHeaders(),
    });
  }
  getScreenManagementCounts(): Observable<any> {
    return this.http.get(this.apiUrl + '/getScreenManagementCounts', {
      headers: this.getDataWithHeaders(),
    });
  }
  getAllScreensData(): Observable<any> {
    return this.http.get(this.apiUrl + '/getAllScreensData', {
      headers: this.getDataWithHeaders(),
    });
  }
  getAdReviewCounts(): Observable<any> {
    return this.http.get(this.apiUrl + '/getAdReviewCounts', {
      headers: this.getDataWithHeaders(),
    });
  }
  getAdreviewData(): Observable<any> {
    return this.http.get(this.apiUrl + '/getAdreviewData', {
      headers: this.getDataWithHeaders(),
    });
  }
  postAdStatus(ad_id:any,status:any): Observable<any> {
    return this.http.post(this.apiUrl + '/approveRejectAd',{'status':status,'ad_id':ad_id}, {
      headers: this.getDataWithHeaders(),
    });
  }
}
