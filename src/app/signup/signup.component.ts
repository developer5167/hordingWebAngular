import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Snackbar } from '../snackbar/snackbar';

@Component({
  selector: 'app-signup',
  imports: [RouterModule, ReactiveFormsModule],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css'],
})
export class SignupComponent {
  signUpForm!: FormGroup;
  constructor(private _fb: FormBuilder) {}

  ngOnInit(): void {
    this.signUpForm = this._fb.group({
      companyName: ['', Validators.required],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
      email: ['', Validators.email],
    });
  }

  submit() {
    if (
      this.signUpForm.controls['password'].value ==
      this.signUpForm.controls['confirmPassword'].value
    ) {
      console.log(this.signUpForm);
    } else {
      console.log('password not matched');
      // this.snackBar.myFunction();
      
      this.signUpForm.controls['password'].setValue('');
      this.signUpForm.controls['confirmPassword'].setValue('');
    }
  }
}
