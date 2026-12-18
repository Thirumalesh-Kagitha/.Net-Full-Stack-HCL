
export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  designation: string;
  phone: string;
}

export interface Task {
  id: number;
  title: string;
  description: string;
  status: 'Pending' | 'In Progress' | 'Completed';
}
