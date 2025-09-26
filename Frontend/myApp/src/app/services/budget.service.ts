import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class BudgetService {
  private createBudgetUrl = 'http://localhost:3000/createBudget';
  private getAllBudgetsUrl = 'http://localhost:3000/getAllBudgets';
  private updateBudgetUrl = 'http://localhost:3000/updateBudget';
  private deleteBudgetUrl = 'http://localhost:3000/deleteBudget';

  constructor(private http: HttpClient) { }

  getAllBudgets(userId: string) {
    const url = `${this.getAllBudgetsUrl}/${userId}`;
    return this.http.get<any[]>(url);
  }

  createBudget(userId: string, formData: any): Observable<any> {
    // console.log(userId);
    const url = `${this.createBudgetUrl}/${userId}`;
    // console.log(url);
    // console.log(formData);
    return this.http.post(url, formData);
  }

  updateBudget(budgetId: string, formData:any): Observable<any> {
    const url = `${this.updateBudgetUrl}/${budgetId}`;
    return this.http.put(url, formData);
  }

  deleteBudget(budgetId: string) {
    const url = `${this.deleteBudgetUrl}/${budgetId}`;
    return this.http.delete(url);
  }

  getCategoryTotals(userId: string): Observable<any[]> {
    return this.http.get<any[]>(`http://localhost:3000/categoryTotals/${userId}`);
  }
}
