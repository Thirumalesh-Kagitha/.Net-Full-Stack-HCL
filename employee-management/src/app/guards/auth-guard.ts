
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route) => {

  const router = inject(Router);

  // Get logged-in user from localStorage
  const userData = localStorage.getItem('currentUser');

  // Check whether user is logged in
  if (!userData) {
    return router.createUrlTree(['/login']);
  }

  const user = JSON.parse(userData);

  // Get the required role from the route
  const requiredRole = route.data['role'];

  // Check whether the user's role matches
  if (requiredRole && user.role !== requiredRole) {
    return router.createUrlTree(['/unauthorized']);
  }

  // Allow access
  return true;
};
