import { Injectable } from "@angular/core";
import { BehaviorSubject, catchError, map, Observable, of } from "rxjs";
import { User } from "../authorization/models/user.model";
import { HttpClient } from "@angular/common/http";
import { Router } from "@angular/router";

@Injectable({
    providedIn:'root'
})

export class AuthorizationService{

    private accessToken:string='';
    private userSubject = new BehaviorSubject<User |null>(null);

    constructor(private http:HttpClient,private router:Router){}
    setAccessToken(token:string){
        this.accessToken = token;
    }

    getAccessToken():string | null{
        return this.accessToken;
    }

    setUser(userData:any){
        this.userSubject.next(userData);
    }

    getUser(){
        return this.userSubject.asObservable();
    }

    tryRestoreSession():Observable<boolean>{
        // console.log("refersh token called")
       return this.http.get('http://localhost:3000/refresh-token',{
            observe:'response',
            withCredentials:true
        }).pipe(
            map(res => {
                const accessToken = res.headers.get('Authorization') || '';
                const user = res.body as User;
                this.setAccessToken(accessToken);
                this.setUser(user);
                return true;
            }),
            catchError(() => {
                this.router.navigate(['/home']);
                return of(false);
            })
        );
    }

    isLoggedIn():boolean{
        return !!this.getAccessToken();
    }

    logout(){
        // console.log("Inside auth Logout");
        this.http.post('http://localhost:3000/logout',{},{withCredentials:true}).subscribe(() => {
            // console.log("user successfully logged out");
            this.accessToken = '';
            this.userSubject.next(null);
        });
        this.router.navigate(['/home']);
    }
}