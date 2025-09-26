import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Route } from '@angular/router';
import { Router } from '@angular/router';
import { AuthService } from '../services/Auth-Service';
import { AuthorizationService } from '../authorization/auth.service';
import { User } from '../authorization/models/user.model';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.css']
})

export class LoginPageComponent {

  loginForm!: FormGroup;

  constructor(private fb:FormBuilder, private authService: AuthService, private router: Router, private authorizationService: AuthorizationService){}

 ngOnInit():void{
  this.loginForm=this.fb.group({
    emailId:['',[Validators.required,Validators.email]],
    password:['',[Validators.required]]
    /*1.At least one letter (UpperCase or lowerCase)
    2.At least one digit
    3.minimum 8 characters and max 12 characters
     */
  });
 }

  onLogin(): void{
    if(this.loginForm.invalid) return;

    this.authService.login(this.loginForm.value).subscribe({
      next: (res:any) =>{
        // console.log("login called")
        const accessToken = res.headers.get('Authorization');
        const user = res.body as User;
        if(accessToken){
          this.authorizationService.setAccessToken(accessToken);
        }
        if(user){
          this.authorizationService.setUser(user);
        }
        // console.log(accessToken+res.body);
        // console.log(user.name);
        if(user && accessToken){
          alert('Login Successful!!!')
          this.router.navigate(['/dashboard']);
        }
        
      
      },
      error: (err: any) =>{
        alert(err?.error?.message || 'Invalid Login Credentials')
      }
    });
  }
}

  

