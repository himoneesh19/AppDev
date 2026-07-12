export interface Person {
  id: number;
  name: string;
  role: string;
  email: string;
}

export const directoryData: Person[] = [
  {
    id: 1,
    name: 'Himoneesh Sharma',
    role: 'Intern',
    email: 'himoneesh.sharma@example.com',
  },
  {
    id: 2,
    name: 'Ava Patel',
    role: 'Lead Architect',
    email: 'ava.patel@example.com',
  },
  {
    id: 3,
    name: 'Daniel Kim',
    role: 'Senior Engineer',
    email: 'daniel.kim@example.com',
  },
];
