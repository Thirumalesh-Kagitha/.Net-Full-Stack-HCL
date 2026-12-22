import { Injectable } from '@angular/core';
import { JobApplication } from '../types/application-type';
@Injectable({providedIn:'root'})
export class ApplicationService {
 private applications:JobApplication[]=[]; private nextId=1;
 addApplication(application:Omit<JobApplication,'id'|'submittedAt'>):JobApplication{
  const saved:JobApplication={...application,id:this.nextId++,submittedAt:new Date().toISOString()};
  this.applications=[saved,...this.applications];return saved;
 }
 getAllApplications():JobApplication[]{return [...this.applications];}
 getApplicationById(id:number):JobApplication|undefined{return this.applications.find(a=>a.id===id);}
 deleteApplication(id:number):void{this.applications=this.applications.filter(a=>a.id!==id);}
}
