import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IncomeComponent } from './income.component'; 
import { RouterModule, Routes }from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

const routes: Routes = [
    {path: '', component: IncomeComponent}
];

@NgModule({
    declarations: [IncomeComponent],
    imports: [
        CommonModule, 
        RouterModule.forChild(routes),
        FormsModule,
        ReactiveFormsModule,
    ],
})

export class IncomeModule {}
