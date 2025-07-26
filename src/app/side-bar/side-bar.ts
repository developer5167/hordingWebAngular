import { Component } from '@angular/core';
import { Dashboard } from '../dashboard/dashboard';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-side-bar',
  imports: [RouterModule],
  templateUrl: './side-bar.html',
  styleUrl: './side-bar.css'
})
export class SideBar {
constructor(private router:Router){}
  logout(){
    sessionStorage.removeItem('isLogin')
    this.router.navigate(["/"])
  }
}
