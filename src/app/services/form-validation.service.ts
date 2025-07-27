import { Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class FormValidationService {

  constructor() { }
  
   isFormInvalid(form: FormGroup): boolean {
    for (const key in form.controls) {
      if (form.controls[key].invalid) {
        form.controls[key].markAsTouched();
      }
    }
    return form.invalid;
  }

  // Returns form errors as a key-value object
  getFormErrors(form: FormGroup): { [key: string]: string } {
    const errorMessages: { [key: string]: string } = {};

    for (const key in form.controls) { debugger
      const control = form.controls[key];
      const element = document.getElementById(key) as HTMLElement;
      const labelName = element?.title || key;
      // if (control.errors && control.touched) {
        if (control.errors && control.touched) {
        const firstErrorKey = Object.keys(control.errors)[0];
        errorMessages[key] = this.getErrorMessage(firstErrorKey, control.errors[firstErrorKey],labelName);
      }else{
        if(control.errors || control.invalid || control.touched || control.dirty){
          errorMessages[key] = ''
        }
      }
    }

    return errorMessages;
  }

  // Customize this as per your app needs
  private getErrorMessage(errorKey: string, errorValue: any,labelName:any): string { debugger
    const messages: any = {
      required: labelName + ' is required.',
      minlength: `Minimum length is ${errorValue.requiredLength}.`,
      maxlength: `Maximum length is ${errorValue.requiredLength}.`,
      email: 'Please enter a valid email address.',
      pattern: 'Invalid format.',
    };

    return messages[errorKey] || 'Invalid field.';
  }
}
