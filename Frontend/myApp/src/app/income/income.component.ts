import { Component, HostListener } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, NavigationEnd } from '@angular/router';
import { IncomeService } from '../services/income.service';
import { AuthorizationService } from '../authorization/auth.service';

@Component({
  selector: 'app-income',
  templateUrl: './income.component.html',
  styleUrls: ['./income.component.css']
})
export class IncomeComponent {
  addIncomeForm!:FormGroup;
  editIncomeForm!:FormGroup;
  user:any;
  currentRoute;
  constructor(private fb:FormBuilder, private router: Router, private incomeService: IncomeService,private auth:AuthorizationService){
   this.auth.getUser().subscribe(data=>{
    this.user = data;
    // console.log(this.user);
   },err=>{
    console.log(err);
   })
   this.router.events.subscribe(event=>{
    if (event instanceof NavigationEnd){
      this.currentRoute=event.url
    }
  })
  }
  

showProfileBox=false;
toggleProfileBox():void{
  this.showProfileBox=!this.showProfileBox;
}
closeProfileBox():void{
  this.showProfileBox=false;
}
signOut():void{
  // this.closeProfileBox();
  console.log('Signed out');
  this.auth.logout();
}
@HostListener('document:click',['$event.target']) onClickOutside(target:HTMLElement):void{
  const clickedInside=target.closest('.profile-box') || target.closest('.profile-icon');
  if(!clickedInside){
    this.closeProfileBox()
  }
}

incomes: any[] = [];
totalIncome: number = 0;


ngOnInit():void{
  this.addIncomeForm = this.fb.group({
    incomeType: [this.selectedOption, Validators.required],
    amount: ['', [Validators.required, Validators.min(1)]],
    date: ['']
  });

  this.editIncomeForm = this.fb.group({
    incomeType: [this.selectedOption, Validators.required],
    amount: ['', [Validators.required, Validators.min(1)]],
    date: ['', Validators.required]
  });

  this.auth.getUser().subscribe(data => {
    this.user = data;
    this.fetchIncomes();
  })
}

//read operation
fetchIncomes(): void {
  const userId = this.user?._id;
  if (!userId) return;

  this.incomeService.getAllIncomes(userId).subscribe({
    next: (data) => {
      // console.log(data)
      this.incomes = data;
      this.sortIncomesByDate();
      this.totalIncome = data.reduce((acc, item) => acc + Number(item.amount), 0);
    },
    error: (err) => {
      console.error('Failed to fetch incomes', err);
    }
  });
}

sortIncomesByDate(): void {
  this.incomes.sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return dateB.getTime() - dateA.getTime(); // Descending: latest first
  });
}


//create operation
onSubmit(){
  // console.log("submitted");
  if(this.addIncomeForm.valid){
    const userId = this.user?._id;
    this.incomeService.createIncome(userId,this.addIncomeForm.value).subscribe({
      next: (response) =>{
        alert(response.message || 'Income added Successfully');
        this.addIncomeForm.reset();
        this.fetchIncomes();
      },
      error: (err)=>{
        alert('Failed to add income');
        console.error(err);
      }
    });
  }
}

//delete operation
onDelete(income: any):void {
  if(confirm(`Are you sure you want to delete ${income.incomeType}?`)){
    const incomeId = income.incomeId;
    this.incomeService.deleteIncome(incomeId).subscribe({
      next: () =>{
      this.incomes = this.incomes.filter(i => i.incomeId !== income.incomeId);
      alert('Income Deleted');
      },
      error: (err) => {
        alert('Delete operation failed');
      }
    });
  }
}

//update operation
selectedIncomeId: string | null = null;
onEdit(income: any){
  this.selectedIncomeId = income.incomeId;
  const formattedDate = new Date(income.date).toISOString().split('T')[0];
    this.editIncomeForm.patchValue({
    incomeType: income.incomeType,
    amount: income.amount,
    date: formattedDate
  });
}

onUpdate(){
  if(this.selectedIncomeId){
    const updatedIncome = this.editIncomeForm.value;

    this.incomeService.updateIncome(this.selectedIncomeId, updatedIncome).subscribe(() =>{
      this.selectedIncomeId = null;
      this.editIncomeForm.reset();
    });
  }
  this.auth.getUser().subscribe(data => {
    this.user = data;
    this.fetchIncomes();
  })
}

cancelEdit(){
  this.selectedIncomeId = null;
  this.editIncomeForm.reset();
}

selectedOption: string = '';
options: string[] = ['Salary', 'freelance', 'investment-returns','gift','others'];

onOptionChange(value: string): void {
  this.selectedOption = value;
  console.log('Selected:', this.selectedOption);
}

}
