import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../services/auth-service';

@Component({
  selector: 'app-login',
  imports: [RouterModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  constructor(public _fb:FormBuilder, public router:Router, private authService:AuthService){

  }
  loginForm!: FormGroup;

  ngOnInit():void{
    this.loginForm = this._fb.group({
      email:['',Validators.email],
      password:['',Validators.required],
    })
  }
  login(){
    if(this.loginForm.controls['email'].value == "admin@gmail.com" && this.loginForm.controls['password'].value == "admin"){
      sessionStorage.setItem('isLogin', 'true')
      this.router.navigate(["/dashboard"])
    }
  }
}
