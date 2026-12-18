
import { Employee, Task } from '../models/employee';

export const EMPLOYEES: Employee[] = [
  {
    id: 1,
    name: 'Rahul Sharma',
    email: 'employee@gmail.com',
    department: 'IT',
    designation: 'Software Developer',
    phone: '9876543210'
  },
  {
    id: 2,
    name: 'Priya Reddy',
    email: 'priya@gmail.com',
    department: 'HR',
    designation: 'HR Executive',
    phone: '9876543211'
  },
  {
    id: 3,
    name: 'Arjun Kumar',
    email: 'arjun@gmail.com',
    department: 'Finance',
    designation: 'Accountant',
    phone: '9876543212'
  },
  {
    id: 4,
    name: 'Sneha Rao',
    email: 'sneha@gmail.com',
    department: 'IT',
    designation: 'Frontend Developer',
    phone: '9876543213'
  },
  {
    id: 5,
    name: 'Kiran Reddy',
    email: 'kiran@gmail.com',
    department: 'Marketing',
    designation: 'Marketing Executive',
    phone: '9876543214'
  }
];

export const EMPLOYEE_TASKS: Task[] = [
  {
    id: 1,
    title: 'Complete Angular Project',
    description: 'Develop the employee management application.',
    status: 'In Progress'
  },
  {
    id: 2,
    title: 'Attend Team Meeting',
    description: 'Discuss weekly project progress.',
    status: 'Completed'
  },
  {
    id: 3,
    title: 'Prepare Documentation',
    description: 'Prepare project documentation.',
    status: 'Pending'
  }
];
