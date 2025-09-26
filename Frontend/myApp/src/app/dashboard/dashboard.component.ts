import { Component, HostListener, OnInit } from '@angular/core';
import { CanvasJS } from '@canvasjs/angular-charts';
import { AuthorizationService } from '../authorization/auth.service';
import { IncomeService } from '../services/income.service';
import { ExpensesService } from '../services/expenses.service';
import { Router,NavigationEnd } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  user:any;
  showProfileBox=false;
  currentDate=new Date();

  totalIncome = 0;
  totalExpense = 0;
  balance = 0;
  recentTransactions: any[] = [];
  currentRoute;
  constructor(private auth:AuthorizationService, private incomeService: IncomeService, private expenseService: ExpensesService, private router:Router){
    this.router.events.subscribe(event=>{
      if (event instanceof NavigationEnd){
        this.currentRoute=event.url
      }
    })
  }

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

  ngOnInit(): void{
    this.auth.getUser().subscribe(data=>{
      // console.log(data);
      this.user = data;
    },err=>{
      console.log(err);
    });
    this.loadDashboardData();
    // this.renderChart();
  }

  loadDashboardData(): void {
    const userId = this.user?._id;
    this.incomeService.getAllIncomes(userId).subscribe(incomes => {
       this.expenseService.getAllExpenses(userId).subscribe(expenses => { 
        const incomeTx = incomes.map(i => ({ ...i, type: 'Income', date: new Date(i.date) })); 
        const expenseTx = expenses.map(e => ({ ...e, type: 'Expense', date: new Date(e.date) }));

        this.recentTransactions = [...incomeTx, ...expenseTx]
          .sort((a, b) => b.date.getTime() - a.date.getTime())
          .slice(0, 10);

        this.totalIncome = incomeTx.reduce((sum, i) => sum + i.amount, 0);
        this.totalExpense = expenseTx.reduce((sum, e) => sum + e.amount, 0);
        this.balance = this.totalIncome - this.totalExpense;
      
        this.renderChart();  
       });
    });
  }

  renderChart(): void {
    const total = this.totalIncome + this.totalExpense + this.balance;
    const ex = (this.totalExpense / total) * 100; 
    const inco = (this.totalIncome / total) * 100; 
    const bal = (this.balance / total) * 100;

    const chart = new CanvasJS.Chart("chartContainer", {
      animationEnabled: true,
      theme: "dark2",
      // exportEnabled:true,
      backgroundColor: "#2d2d44",
      subtitles: [{
        text: "Balance: ₹" + this.balance.toFixed(1),
        verticalAlign: "center",
        horizontalAlign: "center",
        dockInsidePlotArea: true,
        fontSize: 24,
        fontFamily: "Times New Roman",
        fontColor: "#bdc7ce"
      }],
      data: [{
        type: "doughnut",
        innerRadius: "75%",
        outerRadius: "70%",
        yValueFormatString: "#,###.#'%'",
        indexLabelFontFamily: "Times New Roman",
        dataPoints: [
          { y: ex, name: "Expense", color: "#f67280" }, //28
          { y: inco, name: "Income", color: "#45ada8" }, //32
          { y: bal, name: "Balance", color: "#7ed957" } //40
        ]
      }]
    });
    
    chart.render();
    
    } 
    
  }
