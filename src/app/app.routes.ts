import { Routes } from '@angular/router';
import { Login2 } from './login2/login2';
import { About2 } from './about2/about2';
import { Contact2 } from './contact2/contact2';
import { Home2 } from './home2/home2';
import { PageNotFound } from './page-not-found/page-not-found';
import { UserDynamicRouting } from './user-dynamic-routing/user-dynamic-routing';
import { Profile2 } from './profile2/profile2';

export const routes: Routes = [
    {path:'login2', component:Login2},
    {path:'about2', component:About2},
    {path:'contact2', component:Contact2},
    {path:'', component:Home2},
    {path:'user/:id/:name', component:UserDynamicRouting},
    {path:'profile2', component:Profile2,data:{name:'Ashish Senapati'}},
    {path:"**", component:PageNotFound}// ** is the wildcard and should always be kept at last while adding route definitions
];
