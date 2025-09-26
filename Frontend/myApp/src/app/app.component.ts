import { Component } from '@angular/core';
import { AuthorizationService } from './authorization/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'myApp';
  constructor(private authorizationService: AuthorizationService){
  }
  ngOnInit(){
    // console.log("Refreshing")
    this.authorizationService.tryRestoreSession();
  }
}
