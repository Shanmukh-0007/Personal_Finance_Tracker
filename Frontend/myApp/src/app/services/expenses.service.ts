import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class ExpensesService {
  private createExpenseUrl = 'http://localhost:3000/createExpense';
  private getAllExpensesUrl = 'http://localhost:3000/getAllExpenses';
  private updateExpenseUrl = 'http://localhost:3000/updateExpense';
  private deleteExpenseUrl = 'http://localhost:3000/deleteExpense';

  constructor(private http: HttpClient) { }

  getAllExpenses(userId: string) {
    const url = `${this.getAllExpensesUrl}/${userId}`;
    return this.http.get<any[]>(url);
  }

  createExpense(userId: string, formData: any): Observable<any> {
    // console.log(userId);
    const url = `${this.createExpenseUrl}/${userId}`;
    // console.log(url);
    // console.log(formData);
    return this.http.post(url, formData);
  }

  updateExpense(expenseId: string, formData:any): Observable<any> {
    const url = `${this.updateExpenseUrl}/${expenseId}`;
    return this.http.put(url, formData);
  }

  deleteExpense(expenseId: string) {
    const url = `${this.deleteExpenseUrl}/${expenseId}`;
    return this.http.delete(url);
  }
}
