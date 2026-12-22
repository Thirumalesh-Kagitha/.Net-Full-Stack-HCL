export interface Skill { name:string; proficiency:'Beginner'|'Intermediate'|'Advanced'; }
export interface Project { title:string; technologies:string; description:string; githubUrl:string; }
export interface JobApplication {
 id:number; personalInformation:{fullName:string;email:string;phoneNumber:string;dateOfBirth:string;gender:string;address:string;city:string;pinCode:string};
 educationalInformation:{qualification:string;specialization:string;collegeName:string;graduationYear:number;percentage:number};
 professionalInformation:{jobRole:string;experienceType:'Fresher'|'Experienced';yearsOfExperience:number|null;previousCompany:string;expectedSalary:number;preferredLocation:string;noticePeriod:string};
 skills:Skill[]; projects:Project[]; accountInformation:{username:string}; submittedAt:string;
}
