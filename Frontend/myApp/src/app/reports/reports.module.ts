import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportsComponent } from './reports.component';
import { RouterModule, Routes }from '@angular/router';
import { FormsModule } from '@angular/forms';

const routes: Routes = [
    {path: '', component: ReportsComponent}
];

@NgModule({
  declarations: [ReportsComponent],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule.forChild(routes)
  ]
})
export class ReportsModule { }
