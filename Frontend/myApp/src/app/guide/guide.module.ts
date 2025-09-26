import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GuideComponent } from './guide.component';
import { RouterModule, Routes }from '@angular/router';

const routes: Routes = [
    {path: '', component: GuideComponent}
];

@NgModule({
    // declarations: [GuideComponent],
    imports: [
        CommonModule, 
        RouterModule.forChild(routes),
    ],
})

export class GuideModule {}