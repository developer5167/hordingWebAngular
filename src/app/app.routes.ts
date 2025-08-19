import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { SignupComponent } from './signup/signup.component';
import { Login } from './login/login';
import { Dashboard } from './dashboard/dashboard';
import { SideBar } from './side-bar/side-bar';
import { ScreenManagement } from './screen-management/screen-management';
import { AdReview } from './ad-review/ad-review';
import { UserManagement } from './user-management/user-management';
import { EmergencyAds } from './emergency-ads/emergency-ads';
import { Settings } from './settings/settings';
import { Analytics } from './analytics/analytics';
import { AuthGuard } from './auth-guard';
import { ViewAllAdsComponent } from './view-all-ads-component/view-all-ads-component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'signup',
    component: SignupComponent,
  },
  {
    path: 'login',
    component: Login,
  },
  {
    path: '',
    component: SideBar,
    children: [
      {
        path: 'dashboard',
        component: Dashboard,
        canActivate:[AuthGuard],
        children:[
          {
          path:'viewAllAds',
          component:ViewAllAdsComponent,
          canActivate:[AuthGuard],
        
          }
          
        ]
      },
      {
        path: 'manageScreens',
        component: ScreenManagement,
        canActivate:[AuthGuard]
      },
      {
        path: 'adreview',
        component: AdReview,
        canActivate:[AuthGuard]
      },
      {
        path: 'userManagement',
        component: UserManagement,
        canActivate:[AuthGuard]
      },
      {
        path: 'emergencyAds',
        component: EmergencyAds,
        canActivate:[AuthGuard]
      },
      {
        path: 'settings',
        component: Settings,
        canActivate:[AuthGuard]
      },
      {
        path: 'analytics',
        component: Analytics,
        canActivate:[AuthGuard]
      },
    ],
  },
];
