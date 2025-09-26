import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';



@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private apiUrl = 'http://localhost:3000/';  // Replace with your actual API URL

  constructor(private http: HttpClient) {}

  /**
   * User Signup
   * Sends the signup data to the backend and returns an observable.
   * If the user already exists, an error is thrown.
   * @param data User's signup data
   * @returns Observable with response data
   */
  signup(user: any): Observable<any> {
    console.log(user);
    return this.http.post<any>(`${this.apiUrl}signup`, user);
  }

  login(credentials: {email: string; password: string}): Observable<any>{
    console.log("sent to backend")
    return this.http.post(`${this.apiUrl}login`,credentials,{
      observe:'response',
      withCredentials:true
    });
  }
}
