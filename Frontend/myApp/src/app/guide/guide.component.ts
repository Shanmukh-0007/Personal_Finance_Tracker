import { Component } from '@angular/core';
import { AuthorizationService } from '../authorization/auth.service';
import { Router, NavigationEnd } from '@angular/router';
import { Location } from '@angular/common';

@Component({
  selector: 'app-guide',
  templateUrl: './guide.component.html',
  styleUrls: ['./guide.component.css']
})
export class GuideComponent {
  user:any;
  showProfileBox=false;
  constructor(private router: Router, private auth:AuthorizationService, private location: Location){
     this.auth.getUser().subscribe(data=>{
      this.user = data;
      // console.log(this.user);
     },err=>{
      console.log(err);
     })
    }

    onInit(){
      this.auth.getUser().subscribe(data=>{
        this.user = data;
        // console.log(this.user);
       },err=>{
        console.log(err);
       })
    }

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
  goBack() {
    this.location.back();
  }
  faqs = [
    {
      question: 'What is a personal finance tracker?',
      answer: 'A personal finance tracker is a tool that helps you monitor your income, expenses, savings, and investments to better manage your money.',
      open: false
    },
    {
      question: 'Can I connect my bank accounts in the free version?',
      answer: 'No, the free version of the personal finance trackers does not allow you to link your bank accounts. This version is best for manual operations.',
      open: false
    },
    {
      question: 'Does it support budgeting?',
      answer: 'Yes, budgeting is available in the site. It helps you set spending limits and track progress against your budget.',
      open: false
    },
    {
      question: 'Can I track expenses manually?',
      answer: 'Absolutely. You can manually add income and expenses and categorize them based on the options given.',
      open: false
    },
    {
      question: 'Is the tracker free to use?',
      answer: 'Yes, this personal finance tracker offer free versions with basic features, while the upgraded version require a subscription for advanced tools.',
      open: false
    },
    {
      question: 'How do I categorize my expenses?',
      answer: 'Your Expenses are categorized based on the following factors: Food, Transport, Entertainment, Bills, Health and Others .',
      open: false
    },
    {
      question: 'Will I get reports or insights?',
      answer: 'Yes, you can generate visual reports, charts, and insights to help you understand your spending habits and make better decisions.',
      open: false
    }
  ];
  

  toggleFaq(index: number) {
    this.faqs[index].open = !this.faqs[index].open;
  }
}
