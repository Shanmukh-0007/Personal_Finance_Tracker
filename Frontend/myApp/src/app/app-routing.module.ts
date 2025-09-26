import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginPageComponent } from './login-page/login-page.component';
import { SignUpComponent } from './sign-up/sign-up.component';
import { HomePageComponent } from './home-page/home-page.component';
import { ContactUsComponent } from './contact-us/contact-us.component';
import { AuthGuard } from './authorization/auth.guard';

const routes: Routes = [
 {path:'login',component:LoginPageComponent},
 {path:'signup',component:SignUpComponent},
 {
  path:'dashboard',
  loadChildren: () => import('./dashboard/dashboard.module').then(m => m.DashboardModule),
  canActivate:[AuthGuard]
 },
 {
  path:'income',
  loadChildren: () => import('./income/income.module').then(m => m.IncomeModule),
  canActivate:[AuthGuard]
 },
 {
  path:'expenses',
  loadChildren: () => import('./expenses/expenses.module').then(m => m.ExpensesModule),
  canActivate:[AuthGuard]
 },
 {
  path:'budget',
  loadChildren: () => import('./budget/budget.module').then(m => m.BudgetModule),
  canActivate:[AuthGuard]
 },
 {
  path:'reports',
  loadChildren:()=>import('./reports/reports.module').then(m=>m.ReportsModule),
  canActivate:[AuthGuard]
 },
{
  path:'updateprofile',
  loadChildren:()=>import('./profile/profile.module').then(m=>m.ProfileModule),
  canActivate:[AuthGuard]
},
{
  path:'guide',
  loadChildren:()=>import('./guide/guide.module').then(m=>m.GuideModule),
  canActivate:[AuthGuard]
},
{path:'contactUs',component:ContactUsComponent},
 {path:'home',component:HomePageComponent},
 {path:'**',redirectTo:'home',pathMatch:'full'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
