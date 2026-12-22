import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { JobApplicationForm } from './pages/job-application-form/job-application-form';
import { ApplicationList } from './pages/application-list/application-list';
import { ApplicationDetails } from './pages/application-details/application-details';
export const routes: Routes = [
 {path:'',redirectTo:'home',pathMatch:'full'},
 {path:'home',component:Home},
 {path:'apply',component:JobApplicationForm},
 {path:'applications',component:ApplicationList},
 {path:'applications/:id',component:ApplicationDetails},
 {path:'**',redirectTo:'home'}
];
