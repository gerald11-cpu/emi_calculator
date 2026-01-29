import { Routes } from '@angular/router';
import { LandingPage } from './pages/landing-page/landing-page';
import { Register } from './pages/register/register';
import { Login } from './pages/login/login';
import { CalculatorPage } from './pages/calculator-page/calculator-page';

export const routes: Routes = [
    {
path:'',component:LandingPage    
},
{
path:'register',component:Register
},
{
    path:'login',component:Login
},
{
    path:'cal',component:CalculatorPage
}
];
