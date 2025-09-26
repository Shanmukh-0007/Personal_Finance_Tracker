import { Component, HostListener } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router,NavigationEnd} from '@angular/router';
import { ExpensesService } from '../services/expenses.service';
import { AuthorizationService } from '../authorization/auth.service';

@Component({
  selector: 'app-expenses',
  templateUrl: './expenses.component.html',
  styleUrls: ['./expenses.component.css']
})
export class ExpensesComponent {
  addExpenseForm!: FormGroup;
  editExpenseForm!: FormGroup;
  user:any;
  currentRoute;
 constructor(private fb:FormBuilder, private router: Router, private expenseService: ExpensesService, private auth:AuthorizationService){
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

expenses: any[] = [];
totalExpense: number = 0;


ngOnInit():void{
  this.addExpenseForm = this.fb.group({
    category: [this.selectedOption, Validators.required],
    description: [''],
    amount: ['', [Validators.required, Validators.min(1)]],
    date: ['']
  });

  this.editExpenseForm = this.fb.group({
    category: [this.selectedOption, Validators.required],
    description: [''],
    amount: ['', [Validators.required, Validators.min(1)]],
    date: ['', Validators.required]
  });

  this.auth.getUser().subscribe(data => {
    this.user = data;
    this.fetchExpenses();
  })
}

//read operation
fetchExpenses(): void {
  const userId = this.user?._id;
  if (!userId) return;

  this.expenseService.getAllExpenses(userId).subscribe({
    next: (data) => {
      this.expenses = data;
      this.sortExpensesByDate();
      this.totalExpense = data.reduce((acc, item) => acc + Number(item.amount), 0);
    },
    error: (err) => {
      console.error('Failed to fetch expenses', err);
    }
  });
}

sortExpensesByDate(): void {
  this.expenses.sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return dateB.getTime() - dateA.getTime(); // Descending: latest first
  });
}

//create operation
onSubmit(){
  // console.log("submitted");
  if(this.addExpenseForm.valid){
    const userId = this.user?._id;
    // console.log(userId);
    this.expenseService.createExpense(userId,this.addExpenseForm.value).subscribe({
      next: (response) =>{
        alert(response.message || 'Expense added Successfully');
        this.addExpenseForm.reset();
        this.fetchExpenses();
      },
      error: (err)=>{
        alert('Failed to add expense');
        console.error(err);
      }
    });
  }  
}

//delete operation
onDelete(expense: any):void {
  if(confirm(`Are you sure you want to delete ${expense.category}?`)){
    const expenseId = expense.expenseId;
    this.expenseService.deleteExpense(expenseId).subscribe({
      next: () =>{
      this.expenses = this.expenses.filter(i => i.expenseId !== expense.expenseId);
      alert('Expense Deleted');
      },
      error: (err) => {
        alert('Delete operation failed');
      }
    });
  }
}

//update operation
selectedExpenseId: string | null = null;
onEdit(expense: any){
  this.selectedExpenseId = expense.expenseId;
  const formattedDate = new Date(expense.date).toISOString().split('T')[0];
    this.editExpenseForm.patchValue({
    category: expense.category,
    description: expense.description,
    amount: expense.amount,
    date: formattedDate
  });
}

onUpdate(){
  if(this.selectedExpenseId){
    const updatedExpense = this.editExpenseForm.value;

    this.expenseService.updateExpense(this.selectedExpenseId, updatedExpense).subscribe(() =>{
      this.selectedExpenseId = null;
      this.editExpenseForm.reset();
    });
  }
  this.auth.getUser().subscribe(data => {
    this.user = data;
    this.fetchExpenses();
  })
}

cancelEdit(){
  this.selectedExpenseId = null;
  this.editExpenseForm.reset();
}


selectedOption: string = '';
options: string[] = ['Food', 'Transport', 'Entertainment','Bills','Health','Others'];

onOptionChange(value: string): void {
  this.selectedOption = value;
  console.log('Selected:', this.selectedOption);
}

}
