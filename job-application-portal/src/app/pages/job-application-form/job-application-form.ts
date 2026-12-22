import { Component,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray,FormBuilder,FormGroup,ReactiveFormsModule,Validators } from '@angular/forms';
import { Router,RouterLink } from '@angular/router';
import { ApplicationService } from '../../services/application.service';
import { JOB_ROLES,NOTICE_PERIODS,PROFICIENCY,QUALIFICATIONS } from '../../model/application-data';
import { emailDomainValidator,minimumAgeValidator,nameValidator,passwordMatchValidator,passwordStrengthValidator,uniqueSkillValidator,usernameValidator } from '../../validators/custom-validators';
@Component({selector:'app-job-application-form',standalone:true,imports:[CommonModule,ReactiveFormsModule,RouterLink],templateUrl:'./job-application-form.html',styleUrl:'./job-application-form.css'})
export class JobApplicationForm implements OnInit {
 qualifications=QUALIFICATIONS;jobRoles=JOB_ROLES;proficiency=PROFICIENCY;noticePeriods=NOTICE_PERIODS;
 successMessage='';sampleLoaded=false;
 form:FormGroup;
 constructor(private fb:FormBuilder,private service:ApplicationService,private router:Router){
  this.form=this.fb.group({
   personalInformation:this.fb.group({
    fullName:['',[Validators.required,Validators.minLength(3),nameValidator()]],
    email:['',[Validators.required,Validators.email,emailDomainValidator(['gmail.com','outlook.com','yahoo.com'])]],
    phoneNumber:['',[Validators.required,Validators.maxLength(10),Validators.pattern(/^[0-9]{10}$/)]],
    dateOfBirth:['',[Validators.required,minimumAgeValidator(18)]],
    gender:['',Validators.required],address:['',[Validators.required,Validators.minLength(10)]],
    city:['',Validators.required],pinCode:['',[Validators.required,Validators.maxLength(6),Validators.pattern(/^[0-9]{6}$/)]]
   }),
   educationalInformation:this.fb.group({
    qualification:['',Validators.required],specialization:['',Validators.required],collegeName:['',Validators.required],
    graduationYear:['',[Validators.required,Validators.min(1950),Validators.max(new Date().getFullYear())]],
    percentage:['',[Validators.required,Validators.min(0),Validators.max(100)]]
   }),
   professionalInformation:this.fb.group({
    jobRole:['',Validators.required],experienceType:['Fresher',Validators.required],
    yearsOfExperience:[{value:'',disabled:true}],previousCompany:[{value:'',disabled:true}],
    expectedSalary:['',[Validators.required,Validators.min(15000)]],preferredLocation:['',Validators.required],
    noticePeriod:[{value:'',disabled:true}]
   }),
   skills:this.fb.array([this.createSkill()],uniqueSkillValidator()),
   projects:this.fb.array([]),
   accountInformation:this.fb.group({
    username:['',[Validators.required,Validators.minLength(5),usernameValidator()]],
    password:['',[Validators.required,passwordStrengthValidator()]],
    confirmPassword:['',Validators.required],
    terms:[false,Validators.requiredTrue]
   },{validators:passwordMatchValidator()})
  });
 }
 ngOnInit(){this.form.get('professionalInformation.experienceType')?.valueChanges.subscribe(v=>this.updateExperienceValidators(v));}
 get personal(){return this.form.get('personalInformation') as FormGroup}
 get education(){return this.form.get('educationalInformation') as FormGroup}
 get professional(){return this.form.get('professionalInformation') as FormGroup}
 get account(){return this.form.get('accountInformation') as FormGroup}
 get skills(){return this.form.get('skills') as FormArray}
 get projects(){return this.form.get('projects') as FormArray}
 get experienced(){return this.professional.get('experienceType')?.value==='Experienced'}
 createSkill(){return this.fb.group({name:['',Validators.required],proficiency:['Beginner',Validators.required]});}
 createProject(){return this.fb.group({title:['',Validators.required],technologies:['',Validators.required],description:['',[Validators.required,Validators.minLength(20)]],githubUrl:['',Validators.pattern(/^https:\/\/(www\.)?github\.com\/.+/)]});}
 addSkill(){if(this.skills.length<10)this.skills.push(this.createSkill());}
 removeSkill(i:number){if(this.skills.length>1)this.skills.removeAt(i);}
 addProject(){this.projects.push(this.createProject());}
 removeProject(i:number){this.projects.removeAt(i);}
 updateExperienceValidators(type:string){
  const names=['yearsOfExperience','previousCompany','noticePeriod'];
  names.forEach(n=>{const c=this.professional.get(n)!;c.enable({emitEvent:false});c.clearValidators();if(type==='Experienced'){c.setValidators(n==='yearsOfExperience'?[Validators.required,Validators.min(0.01)]:[Validators.required]);}else{c.setValue('',{emitEvent:false});c.disable({emitEvent:false});}c.updateValueAndValidity({emitEvent:false});});
 }
 isInvalid(path:string):boolean{const c=this.form.get(path);return !!c&&(c.touched||c.dirty)&&c.invalid;}
 error(path:string):string{
  const e=this.form.get(path)?.errors;if(!e)return '';
  if(e['required'])return 'This field is required.';
  if(e['minlength'])return `Enter at least ${e['minlength'].requiredLength} characters.`;
  if(e['email'])return 'Enter a valid email address.';
  if(e['emailDomainValidator'])return 'Please enter an email with an allowed domain.';
  if(e['nameValidator'])return 'Name must contain only alphabetic characters and spaces.';
  if(e['pattern'])return 'Please enter a value in the required format.';
  if(e['minimumAge'])return 'Applicant must be at least 18 years old.';
  if(e['min'])return `Value must be at least ${e['min'].min}.`;
  if(e['max'])return `Value cannot exceed ${e['max'].max}.`;
  if(e['usernameValidator'])return 'Start with a letter; use only letters, numbers and underscores.';
  return 'Please check this value.';
 }
 passwordErrors():string[]{const e=this.account.get('password')?.errors?.['passwordStrength'];if(!e)return [];const out=[];if(e.minLength)out.push('At least 6 characters');if(e.uppercase)out.push('One uppercase letter');if(e.lowercase)out.push('One lowercase letter');if(e.number)out.push('One number');if(e.special)out.push('One special character');if(e.whitespace)out.push('No whitespace');return out;}
 get passwordMismatch(){return this.account.hasError('passwordMismatch')&&(this.account.get('confirmPassword')?.touched||this.account.get('confirmPassword')?.dirty);}
 loadSample(){this.form.setValue({
  personalInformation:{fullName:'Alex Johnson',email:'alex.johnson@gmail.com',phoneNumber:'9876543210',dateOfBirth:'1998-05-12',gender:'Male',address:'12 Green Park Road, Sector 4',city:'Hyderabad',pinCode:'500081'},
  educationalInformation:{qualification:'B.Tech',specialization:'Computer Science',collegeName:'ABC Institute of Technology',graduationYear:new Date().getFullYear()-1,percentage:85},
  professionalInformation:{jobRole:'Frontend Developer',experienceType:'Fresher',yearsOfExperience:'',previousCompany:'',expectedSalary:35000,preferredLocation:'Hyderabad',noticePeriod:''},
  skills:[{name:'Angular',proficiency:'Advanced'}],projects:[],
  accountInformation:{username:'alex_john',password:'Job@123',confirmPassword:'Job@123',terms:true}
 });this.sampleLoaded=true;}
 patchPersonal(){this.personal.patchValue({city:'Bengaluru',address:'Updated address, Bengaluru'});}
 resetForm(){this.form.reset();this.form.get('professionalInformation.experienceType')?.setValue('Fresher');this.skills.clear();this.skills.push(this.createSkill());this.projects.clear();this.updateExperienceValidators('Fresher');this.successMessage='';}
 submit(){this.successMessage='';if(this.form.invalid){this.form.markAllAsTouched();return;}
  const raw=this.form.getRawValue();const {password,confirmPassword,...accountSafe}=raw.accountInformation;
  const payload:any={...raw,accountInformation:accountSafe};
  delete payload.accountInformation.terms;
  this.service.addApplication(payload);this.successMessage='Your application has been submitted successfully!';
  this.router.navigate(['/applications']);
 }
}
