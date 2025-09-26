import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { AuthorizationService } from '../authorization/auth.service';
import { Router, NavigationEnd } from '@angular/router';
import { Location } from '@angular/common';

@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.css']
})
export class ContactUsComponent {
  user:any;
  showProfileBox=false;
  toggleProfileBox():void{
    this.showProfileBox=!this.showProfileBox;
  }
  closeProfileBox():void{
    this.showProfileBox=false;
  }
  signOut():void{
    this.closeProfileBox();
    console.log('Signed out');
  }
  constructor(private fb:FormBuilder, private router: Router, private auth:AuthorizationService, private location: Location){
    this.auth.getUser().subscribe(data=>{
     this.user = data;
     // console.log(this.user);
    },err=>{
     console.log(err);
    })
   }
  contactForm:FormGroup
  onInit(){
    this.contactForm=this.fb.group({
      concern:['']
    })
    this.auth.getUser().subscribe(data=>{
      this.user = data;
      // console.log(this.user);
     },err=>{
      console.log(err);
     })
  }
  onSubmit(){
    if (this.contactForm.valid) {
      console.log('Form Submitted:', this.contactForm.value);
    } else {
      console.log('Form Invalid');
    }
  }
  addContactForm=false
  onClick() {
    this.addContactForm=!this.addContactForm
  }
  goBack() {
    this.location.back();
  }
}

