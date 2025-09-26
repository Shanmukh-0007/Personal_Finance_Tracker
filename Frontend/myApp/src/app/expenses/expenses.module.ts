import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExpensesComponent } from './expenses.component'; 
import { RouterModule, Routes }from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

const routes: Routes = [
    {path: '', component: ExpensesComponent}
];

@NgModule({
    declarations: [ExpensesComponent],
    imports: [
        CommonModule, 
        RouterModule.forChild(routes),
        FormsModule,
        ReactiveFormsModule,
    ],
})

export class ExpensesModule {}