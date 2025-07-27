import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../services/auth-service';
import { FormValidationService } from '../services/form-validation.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [RouterModule, ReactiveFormsModule,CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  constructor(public _fb:FormBuilder, public router:Router, private _formValidationService:FormValidationService){

  }
  loginForm!: FormGroup;
errors: { [key: string]: string } = {};
  ngOnInit():void{
    this.loginForm = this._fb.group({
      email:['',Validators.email],
      password:['',Validators.required],
    });
    this._formValidationService.isFormInvalid(this.loginForm);
    this.BlurEventAllControll(this.loginForm);
  }
  BlurEventAllControll(fromgroup: FormGroup) {
      Object.keys(fromgroup.controls).forEach((key: string) => {
        this.setBlurEvent(fromgroup, key);
      })
  }
  setBlurEvent(fromgroup: FormGroup, key: string) {
    let formcontrol;
    formcontrol = fromgroup.get(key);
    if (formcontrol) {
      if (formcontrol instanceof FormGroup) {
        this.BlurEventAllControll(formcontrol)
      }
      else {
        if (formcontrol.validator) {
          this.loginForm.valueChanges.subscribe(() => {
            this.errors = this._formValidationService.getFormErrors(this.loginForm);
          });
        }
      }
    }
  }
  login(){
    if (this._formValidationService.isFormInvalid(this.loginForm)) {
      this.errors = this._formValidationService.getFormErrors(this.loginForm);
      return;
    }else{
    if(this.loginForm.controls['email'].value == "admin@gmail.com" && this.loginForm.controls['password'].value == "admin"){
      sessionStorage.setItem('isLogin', 'true')
      this.router.navigate(["/dashboard"])
    }
  }
  }
}
