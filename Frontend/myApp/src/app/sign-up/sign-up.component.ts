import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/Auth-Service';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.css']
})
export class SignUpComponent implements OnInit {
  signupForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.signupForm = this.fb.group({
      name: ['', [Validators.required]],
      emailId: ['', [Validators.required, Validators.email]],
      password: [
        '',
        [
          Validators.required,
          Validators.pattern(/^(?=.*[A-Za-z])(?=.*\d).{8,12}$/)
        ]
      ],
      confirmpassword: ['', Validators.required]
    }, { validators: this.passwordsMatchValidator });
  }

  // Validator to check if password and confirm password match
  passwordsMatchValidator: ValidatorFn = (group: AbstractControl): ValidationErrors | null => {
    const password = group.get('password')?.value;
    const confirmPassword = group.get('confirmpassword')?.value;

    if (password !== confirmPassword) {
      group.get('confirmpassword')?.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    }

    const errors = group.get('confirmpassword')?.errors;
    if (errors && errors['passwordMismatch']) {
      delete errors['passwordMismatch'];
      if (Object.keys(errors).length === 0) {
        group.get('confirmpassword')?.setErrors(null);
      }
    }

    return null;
  };

  onRegister(): void {
    if (this.signupForm.invalid) {
      alert('Please fill all the fields correctly.');
      return;
    }

    this.authService.signup(this.signupForm.value).subscribe(
      data => {
        alert('Registration successful!');
        this.router.navigate(['/login']);
      },
       (err: any) => {
        console.error(err);
        alert(err?.error?.message || 'Registration failed');
      })
    };
  
}
