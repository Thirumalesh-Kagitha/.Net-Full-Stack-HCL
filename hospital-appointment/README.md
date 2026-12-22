# Hospital Appointment Booking

Angular standalone application using the same project organization as the supplied `college-management-system` reference:
- `src/app/model/` for appointment model and static department/doctor data
- `src/app/pages/` for page and UI components
- `src/app/types/` for TypeScript interfaces
- `app.ts`, `app.html`, `app.css`, `app.routes.ts`, and `app.config.ts` at the app root

## Environment
Designed for Node.js 22.19.0 and Angular CLI 21.2.x.

## Run
```bash
npm install
ng serve
```
Browse to http://localhost:4200.

## Build
```bash
ng build
```

Bootstrap CSS and JavaScript are configured in `angular.json`. Do not add a second Bootstrap import.

This is a front-end demonstration. Appointments are held in the parent component array and are cleared on browser refresh.
