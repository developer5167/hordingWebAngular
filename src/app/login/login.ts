import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../services/auth-service';
import { FormValidationService } from '../services/form-validation.service';
import { CommonModule } from '@angular/common';
import { UserService } from '../services/user-service';

@Component({
  selector: 'app-login',
  imports: [RouterModule, ReactiveFormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  constructor(
    public _fb: FormBuilder,
    public router: Router,
    private _formValidationService: FormValidationService,
    private _userService:UserService,
  ) {}
  loginForm!: FormGroup;
  errors: { [key: string]: string } = {};
  ngOnInit(): void {
    this.loginForm = this._fb.group({
      email: ['', Validators.email],
      password: ['', Validators.required],
    });
    this._formValidationService.isFormInvalid(this.loginForm);
    this.BlurEventAllControll(this.loginForm);
  }
  BlurEventAllControll(fromgroup: FormGroup) {
    Object.keys(fromgroup.controls).forEach((key: string) => {
      this.setBlurEvent(fromgroup, key);
    });
  }
  setBlurEvent(fromgroup: FormGroup, key: string) {
    let formcontrol;
    formcontrol = fromgroup.get(key);
    if (formcontrol) {
      if (formcontrol instanceof FormGroup) {
        this.BlurEventAllControll(formcontrol);
      } else {
        if (formcontrol.validator) {
          this.loginForm.valueChanges.subscribe(() => {
            this.errors = this._formValidationService.getFormErrors(
              this.loginForm
            );
          });
        }
      }
    }
  }
  login() {
    if (this._formValidationService.isFormInvalid(this.loginForm)) {
      this.errors = this._formValidationService.getFormErrors(this.loginForm);
      return;
    } else {
      let data = {
       email: this.loginForm.controls['email'].value,
       password:  this.loginForm.controls['password'].value,
       domain:"example.com"
      }
        
      this._userService.loginUser(data).subscribe((res:any)=>{
        console.log(res);
        if(res.token){
        sessionStorage.setItem('userData', JSON.stringify(res));
        sessionStorage.setItem('isLogin', 'true');
        this.router.navigate(['/dashboard']);
        }else{
          window.alert(res.message)
        }
        
      })
        
      
    }
  }
}
