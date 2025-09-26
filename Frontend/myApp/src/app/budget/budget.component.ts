import { animation } from '@angular/animations';
import { Component, HostListener } from '@angular/core';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Router,NavigationEnd } from '@angular/router';
import { BudgetService } from '../services/budget.service';
import { AuthorizationService } from '../authorization/auth.service';
import { CanvasJS, CanvasJSAngularChartsModule } from '@canvasjs/angular-charts';

@Component({
  selector: 'app-budget',
  templateUrl: './budget.component.html',
  styleUrls: ['./budget.component.css']
})
export class BudgetComponent {
  addBudgetForm!: FormGroup;
  editBudgetForm!: FormGroup;
  user: any;
  currentRoute;
  constructor(private fb: FormBuilder, private router:Router, private budgetService:BudgetService, private auth:AuthorizationService){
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

  showProfileBox = false;
  toggleProfileBox(): void {
    this.showProfileBox = !this.showProfileBox;
  }

  closeProfileBox(): void {
    this.showProfileBox = false;
  }

  signOut(): void {
    // this.closeProfileBox();
    console.log('Signed out');
    this.auth.logout();
  }
  @HostListener('document:click', ['$event.target']) onClickOutside(target: HTMLElement): void {
    const clickedInside = target.closest('.profile-box') || target.closest('.profile-icon');
    if (!clickedInside) {
      this.closeProfileBox();
    }
  }

  budgets: any[] = [];
  monthlyData: any[] = [];
  // spentamt = 1000;
  
  renderChart(): void {
    const currentMonth = new Date().getMonth() + 1;  // JS months are 0-based
    const currentYear = new Date().getFullYear();
  
    // Filter budgets only for the current month and year
    const currentBudgets = this.budgets.filter(budget =>
      +budget.month === currentMonth && +budget.year === currentYear
    );
  
    // Prepare data points for spent and remaining
    const spentDataPoints = currentBudgets.map(budget => ({
      y: budget.totalSpent || 0,
      label: budget.category
    }));
  
    const remainingDataPoints = currentBudgets.map(budget => ({
      y: (budget.amount - (budget.totalSpent || 0)),
      label: budget.category
    }));
  
    const barChart = new CanvasJS.Chart("barChartStuff", {
      animationEnabled: true,
      backgroundColor: "#012B45",
      axisX: {
        title: "Category",
        labelFontColor: "white",
        titleFontColor: "white",
        labelFontFamily: "Times New Roman",
      },
      axisY: {
        title: "Amount",
        labelFontColor: "white",
        titleFontColor: "white",
        labelFontFamily: "Times New Roman",
      },
      legend: {
        fontColor: "white",
        fontFamily: "Times New Roman"
      },      
      toolTip: {
        shared: true
      },
      data: [
        {
          type: "stackedColumn",
          name: "Spent",
          showInLegend: true,
          color: '#ff6b6b',
          yValueFormatString: "#,##0",
          dataPoints: spentDataPoints
        },
        {
          type: "stackedColumn",
          name: "Remaining",
          showInLegend: true,
          color: '#27ae60',
          yValueFormatString: "#,##0",
          dataPoints: remainingDataPoints
        }
      ]
    });
  
    barChart.render();
  }

  ngOnInit(): void {
    this.addBudgetForm = this.fb.group({
      title: ['', [Validators.required]],
      category: [this.selectOption, Validators.required],
      amount: ['', [Validators.required, Validators.min(1)]],
      month: ['', [Validators.required, Validators.min(1), Validators.max(12)]],
      year: ['', [Validators.required, Validators.min(2000), Validators.max(2100)]]
    });
  
    this.editBudgetForm = this.fb.group({
      title: ['', [Validators.required]],
      category: [this.selectOption, Validators.required],
      amount: ['', [Validators.required, Validators.min(1)]],
      month: ['', [Validators.required, Validators.min(1), Validators.max(12)]],
      year: ['', [Validators.required, Validators.min(2000), Validators.max(2100)]]
    });
  
    this.auth.getUser().subscribe(data => {
      this.user = data;
      const userId = this.user?._id;
      if (!userId) return;
  
      this.budgetService.getCategoryTotals(userId).subscribe({
        next: (totals) => {
          this.monthlyData = totals;
  
          this.budgetService.getAllBudgets(userId).subscribe({
            next: (budgetsData) => {
              this.budgets = budgetsData;
  
              this.loadSpentForBudgetsFromYearlyData();
              this.sortBudgetsByDate();  // Sort here before display
              this.renderChart(); 
            },
            error: (err) => console.error('Failed to fetch budgets', err)
          });
        },
        error: (err) => console.error('Error fetching category-wise totals', err)
      });
    });
  }

  //read operation
  fetchBudgets(): void {
    const userId = this.user?._id;
    if (!userId) return;

    this.budgetService.getAllBudgets(userId).subscribe({
      next: (data) => {
        this.budgets = data;
        this.loadSpentForBudgetsFromYearlyData();
        this.sortBudgetsByDate();  // Sort here before display
        this.renderChart(); 
      },
      error: (err) => {
        console.error('Failed to fetch budgets', err);
      }
    });
  }

  sortBudgetsByDate() {
    this.budgets.sort((a, b) => {
      // Convert year and month to comparable numbers: YYYYMM
      const aDate = a.year * 100 + a.month;
      const bDate = b.year * 100 + b.month;
      return bDate - aDate; // descending order
    });
  }

  //create operation
  onSubmit(): void {
    if (this.addBudgetForm.valid) {
      const userId = this.user?._id;
      // console.log(userId);
      this.budgetService.createBudget(userId,this.addBudgetForm.value).subscribe({
        next: (response) =>{
          alert(response.message || 'Budget added Successfully');
          this.addBudgetForm.reset();
          this.fetchBudgets();
        },
        error: (err)=>{
          alert('Failed to add budget');
          console.error(err);
        }
      });
      this.budgetForm=false
    }
  }
  budgetForm=false
  onClick() {
    this.budgetForm=!this.addBudgetForm
  }


  //delete operation
  onDelete(budget: any):void {
    if(confirm(`Are you sure you want to delete ${budget.category}?`)){
      const budgetId = budget.budgetId;
      this.budgetService.deleteBudget(budgetId).subscribe({
        next: () =>{
        this.budgets = this.budgets.filter(i => i.budgetId !== budget.budgetId);
        alert('Budget Deleted');
        },
        error: (err) => {
          alert('Delete operation failed');
        }
      });
    }
  }

  //update operation
  selectedBudgetId: string | null = null;
  onEdit(budget: any){
    this.selectedBudgetId = budget.budgetId;
    this.editBudgetForm.patchValue({
      title: budget.title,
      category: budget.category,
      amount: budget.amount,
      month: budget.month,
      year: budget.year
    });
  }

  onUpdate(){
    if(this.selectedBudgetId){
      const updatedBudget = this.editBudgetForm.value;
  
      this.budgetService.updateBudget(this.selectedBudgetId, updatedBudget).subscribe(() =>{
        this.selectedBudgetId = null;
        this.editBudgetForm.reset();
      });
    }
    this.auth.getUser().subscribe(data => {
      this.user = data;
      this.fetchBudgets();
    })
  }
  
  cancelEdit(){
    this.selectedBudgetId = null;
    this.editBudgetForm.reset();

  }

  
  selectOption: string = '';
  options: string[] = ['Food', 'Transport', 'Entertainment', 'Bills', 'Health', 'Others'];

  onOptionChange(value: string): void {
    this.selectOption = value;
    console.log('Selected:', this.selectOption);
  }

  
  //category wise spent data
  loadSpentForBudgetsFromYearlyData()
  {
    // console.log('Budgets:', this.budgets);
    // console.log('MonthlyData:', this.monthlyData);
    this.budgets.forEach(budget => {
      const match = this.monthlyData.find(entry => 
        entry._id.category === budget.category &&
        entry._id.month === budget.month &&
        entry._id.year === budget.year
      );
      const spent = match ? match.totalSpent : 0;
      const amount = budget.amount || 1; // prevent division by 0
      const progress = Math.min((spent / amount) * 100, 100); // Clamp at 100%

      (budget as any).totalSpent = spent;
      (budget as any).remaining = amount - budget.totalSpent;
      (budget as any).progress = progress;
      (budget as any).exceeded = spent > amount;

      // if (spent > amount) {
      //   alert(`Budget exceeded for category: ${budget.category}`);
      // }
    });
  }

  getMonthName(month: number): string {
    const monthNames = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'
    ];
    return monthNames[month - 1] || '';
  }
  
}

  
