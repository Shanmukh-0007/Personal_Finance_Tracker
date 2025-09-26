import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthorizationService } from '../authorization/auth.service';
import { Location } from '@angular/common';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css'],
})
export class ProfileComponent implements OnInit {
  user: any;
  showProfileBox = false;
  editProfile!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private location: Location,
    private auth: AuthorizationService
  ) {}

  ngOnInit() {
    this.editProfile = this.fb.group({
      userName: [{ value: '', disabled: true }],
      email: [{ value: '', disabled: true }],
      phno: ['', Validators.required],
      pno2: [''],
      address: [''],
    });
  
    this.auth.getUser().subscribe(
      (data) => {
        this.user = data;
        this.editProfile.patchValue({
          userName: this.user.name || '',
          email: this.user.emailId || '',
        });
  
        // Load extra profile data from localStorage if available
        const savedProfile = localStorage.getItem('userProfile');
        if (savedProfile) {
          const profileData = JSON.parse(savedProfile);
          this.editProfile.patchValue(profileData);
        }
      },
      (err) => {
        console.error(err);
      }
    );
  }
  

  toggleProfileBox(): void {
    this.showProfileBox = !this.showProfileBox;
  }

  closeProfileBox(): void {
    this.showProfileBox = false;
  }

  signOut(): void {
    this.closeProfileBox();
    console.log('Signed out');
  }

  goBack() {
    this.location.back();
  }

  onSubmit() {
    if (this.editProfile.valid) {
      const updatedProfile = this.editProfile.getRawValue();
  
      // Save only the extra fields (not name/email)
      const frontendOnlyData = {
        phno: updatedProfile.phno,
        pno2: updatedProfile.pno2,
        address: updatedProfile.address,
      };
  
      localStorage.setItem('userProfile', JSON.stringify(frontendOnlyData));
  
      alert('Successfully Updated Profile');
      this.goBack();
    } else {
      alert('Please fill all required fields correctly.');
      this.editProfile.markAllAsTouched();
    }
  }
  
}
