# Job Application Portal

Angular reactive-forms practice project implementing the supplied SRS.

## Environment and configuration
The workspace/package configuration follows the uploaded `college-management-system` project. Only its project name/target was changed to `job-application-portal`; unrelated project features were not copied.
- Node.js 22.19.0 compatible
- Angular CLI/build 21.2.33 (same as reference)
- Bootstrap CSS via the reference workspace configuration

## Run locally
```bash
npm install
ng serve
```
Open http://localhost:4200.

## Routes
- `/home` — portal introduction
- `/apply` — reactive job application form
- `/applications` — search/filter submitted applications
- `/applications/:id` — application details

## Notes
This is a front-end practice app. Applications are held in an in-memory Angular service and are cleared on refresh. Password and confirm-password values are excluded from stored application data.
