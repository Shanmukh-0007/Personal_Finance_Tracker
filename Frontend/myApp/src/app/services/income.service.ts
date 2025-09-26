import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class IncomeService {
  private createIncomeUrl = 'http://localhost:3000/createIncome';
  private getAllIncomesUrl = 'http://localhost:3000/getAllIncomes';
  private updateIncomeUrl = 'http://localhost:3000/updateIncome';
  private deleteIncomeUrl = 'http://localhost:3000/deleteIncome';

  constructor(private http: HttpClient) { }

  getAllIncomes(userId: string) {
    const url = `${this.getAllIncomesUrl}/${userId}`;
    return this.http.get<any[]>(url);
  }

  createIncome(userId: string, formData: any): Observable<any> {
    // console.log(userId);
    const url = `${this.createIncomeUrl}/${userId}`;
    // console.log(url);
    return this.http.post(url, formData);
  }

  updateIncome(incomeId: string, formData:any): Observable<any> {
    const url = `${this.updateIncomeUrl}/${incomeId}`;
    return this.http.put(url, formData);
  }

  deleteIncome(incomeId: string) {
    const url = `${this.deleteIncomeUrl}/${incomeId}`;
    return this.http.delete(url);
  }
}
