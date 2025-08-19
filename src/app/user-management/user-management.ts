import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { FloatLabel } from 'primeng/floatlabel';
import { InputTextModule } from 'primeng/inputtext';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { SelectModule } from 'primeng/select';
import { FormValidationService } from '../services/form-validation.service';
import { UserService } from '../services/user-service';

@Component({
  selector: 'app-user-management',
  imports: [
    ButtonModule,
    DialogModule,
    FormsModule,
    ButtonModule,
    InputTextModule,
    FloatLabel,
    InputGroupModule,
    InputTextModule,
    InputGroupAddonModule,
    SelectModule,
    ReactiveFormsModule,
  ],
  templateUrl: './user-management.html',
  styleUrl: './user-management.css',
})
export class UserManagement {
  errors: { [key: string]: string } = {};
  constructor(
    public _fb: FormBuilder,
    private _formValidationService: FormValidationService,
    private _userService: UserService
  ) {}
  addUserForm!: FormGroup;
  visible = false;
  name = '';
  selectedRole: any;
  email = '';
  password = '';
  confirmPassword = '';
  mobileNumber = '';
  role = '';

  roles: any[] = [
    { name: 'admin', value: 'admin' },
    { name: 'reviewer', value: 'reviewer' },
  ];

  showDialog() {
    this.visible = true;
  }
  ngOnInit() {
    this.addUserForm = this._fb.group({
      name: ['', Validators.required],
      email: ['', Validators.required, Validators.email],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
      mobileNumber: ['', Validators.required],
      role: ['', Validators.required],
    });
    this._formValidationService.isFormInvalid(this.addUserForm);
    this.BlurEventAllControll(this.addUserForm);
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
          this.addUserForm.valueChanges.subscribe(() => {
            this.errors = this._formValidationService.getFormErrors(
              this.addUserForm
            );
          });
        }
      }
    }
  }
  save() {
    if (this._formValidationService.isFormInvalid(this.addUserForm)) {
      this.errors = this._formValidationService.getFormErrors(this.addUserForm);
      console.log(this._formValidationService.getFormErrors(this.addUserForm));
      return;
    } else {
      if (
        this.addUserForm.controls['password'].value !=
        this.addUserForm.controls['confirmPassword'].value
      ) {
        console.log('password and confirm password are not same');
        return;
      }
      console.log(this.addUserForm.controls['mobileNumber'].value);
      
      if (!this.addUserForm.controls['mobileNumber'].value) {
        console.log('please enter valid mobile number');
        return;
      }

      let data = {
        name: this.addUserForm.controls['name'].value,
        email: this.addUserForm.controls['email'].value,
        password_hash: this.addUserForm.controls['password'].value,
        mobile_number: this.addUserForm.controls['mobileNumber'].value,
        role: this.addUserForm.controls['role'].value,
      };
      this._userService.saveUserRole(data).subscribe({
        next: (res) => {
          this.closeDailoge();
        },
        error: (error) => {},
        complete: () => {},
      });
    }
  }
  closeDailoge() {
    this.visible = false;
    this.addUserForm.reset();
  }
}
