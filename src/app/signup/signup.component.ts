import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Snackbar } from '../snackbar/snackbar';
import { FormValidationService } from '../services/form-validation.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-signup',
  imports: [RouterModule, ReactiveFormsModule,CommonModule],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css'],
})
export class SignupComponent {
  signUpForm!: FormGroup;
  errors: { [key: string]: string } = {};
  constructor(private _fb: FormBuilder, private _formValidationService:FormValidationService) {}

  ngOnInit(): void {
    this.signUpForm = this._fb.group({
      companyName: ['', Validators.required],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
      email: ['', Validators.email],
    });
    this._formValidationService.isFormInvalid(this.signUpForm);
    this.BlurEventAllControll(this.signUpForm);
    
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
          this.signUpForm.valueChanges.subscribe(() => {
            this.errors = this._formValidationService.getFormErrors(this.signUpForm);
          });
        }
      }
    }
  }
  submit() {
    if (this._formValidationService.isFormInvalid(this.signUpForm)) {
      this.errors = this._formValidationService.getFormErrors(this.signUpForm);
      // console.log(this.errors);
      return;
    }else{
      if (
      this.signUpForm.controls['password'].value ==
      this.signUpForm.controls['confirmPassword'].value
    ) {
      console.log(this.signUpForm);
    } else {
      console.log('password not matched');
      
      this.signUpForm.controls['password'].setValue('');
      this.signUpForm.controls['confirmPassword'].setValue('');
    }
    }
    
  }
}
