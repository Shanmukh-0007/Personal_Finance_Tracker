import { Injectable, } from "@angular/core";
import { ActivatedRouteSnapshot, CanActivate,Router, RouterStateSnapshot, UrlTree } from "@angular/router";
import { AuthorizationService } from "./auth.service";
import { take,map, Observable } from "rxjs";

@Injectable({providedIn:'root'})

export class AuthGuard implements CanActivate{
    constructor(private auth:AuthorizationService,private router:Router){}

    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean> {
        return this.auth.tryRestoreSession().pipe(
            map(isLoggedIn => {
                if(isLoggedIn || this.auth.isLoggedIn()) {
                    return true;
                }
                alert("please login");
                this.router.navigate(['/login']);
                return false;
            })
        );  
    }
}