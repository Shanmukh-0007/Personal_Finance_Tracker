import { Component, HostListener, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { IncomeService } from '../services/income.service';
import { ExpensesService } from '../services/expenses.service';
import { AuthorizationService } from '../authorization/auth.service';
import * as XLSX from 'xlsx';
import * as FileSaver from 'file-saver';

@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.css']
})
export class ReportsComponent implements OnInit {
  currentRoute: string;
  showProfileBox = false;
  user: any;
  transactions: any[] = [];
  filteredTransactions: any[] = [];

  filterValues = {
    type: 'all',
    category: 'all',
    month: '',
    startDate: '',
    endDate: ''
  };

  incomeCategories = ['Salary', 'freelance', 'investment-returns', 'gift', 'others'];
  expenseCategories = ['Food', 'Transport', 'Entertainment', 'Bills', 'Health', 'others'];

  constructor(
    private router: Router,
    private incomeService: IncomeService,
    private expenseService: ExpensesService,
    private auth: AuthorizationService
  ) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.currentRoute = event.url;
      }
    });
  }

  get categories(): string[] {
    if (this.filterValues.type === 'Income') return this.incomeCategories;
    if (this.filterValues.type === 'Expense') return this.expenseCategories;
    return [...new Set([...this.incomeCategories, ...this.expenseCategories])];
  }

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

  ngOnInit(): void {
    this.auth.getUser().subscribe(
      data => {
        this.user = data;
        this.loadTransactionHistory();
      },
      err => {
        console.log(err);
      }
    );
  }

  loadTransactionHistory(): void {
    const userId = this.user?._id;
    this.incomeService.getAllIncomes(userId).subscribe(incomes => {
      this.expenseService.getAllExpenses(userId).subscribe(expenses => {
        const incomeTx = incomes.map(i => ({ ...i, type: 'Income', date: new Date(i.date) }));
        const expenseTx = expenses.map(e => ({ ...e, type: 'Expense', date: new Date(e.date) }));

        this.transactions = [...incomeTx, ...expenseTx].sort((a, b) => b.date.getTime() - a.date.getTime());
        this.filteredTransactions = [...this.transactions];
      });
    });
  }

  filter(): void {
    const { type, category, month, startDate, endDate } = this.filterValues;

    this.filteredTransactions = this.transactions.filter(txn => {
      const txnDate = new Date(txn.date);

      const matchesType = type === 'all' || txn.type === type;
      const matchesCategory = category === 'all' || txn.category === category || txn.incomeType === category;

      const matchesMonth = !month || (
        txnDate.getFullYear() === +month.split('-')[0] &&
        txnDate.getMonth() === (+month.split('-')[1] - 1)
      );

      const matchesDateRange =
        (!startDate || txnDate >= new Date(startDate)) &&
        (!endDate || txnDate <= new Date(endDate));

      return matchesType && matchesCategory && matchesMonth && matchesDateRange;
    });
  }

  resetFilter(): void {
    this.filterValues = {
      type: 'all',
      category: 'all',
      month: '',
      startDate: '',
      endDate: ''
    };
    this.filteredTransactions = [...this.transactions];
  }

  downloadExcel(): void {
    if (this.filteredTransactions.length === 0) {
      alert("No transactions to export.");
      return;
    }
  
    const exportData = this.filteredTransactions.map(tx => ({
      Date: new Date(tx.date).toLocaleDateString(),
      Type: tx.type,
      Category: tx.category || tx.incomeType || '',
      Amount: tx.amount,
      Note: tx.note || ''
    }));
  
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(exportData);
    const workbook: XLSX.WorkBook = {
      Sheets: { 'Transactions': worksheet },
      SheetNames: ['Transactions']
    };
  
    const excelBuffer: any = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  
    const data: Blob = new Blob([excelBuffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8'
    });
  
    const fileName = `Spendora_Report_${new Date().toISOString().slice(0, 10)}.xlsx`;
    FileSaver.saveAs(data, fileName);
    alert("Report downloaded successfully as Excel file!");
  }
}


