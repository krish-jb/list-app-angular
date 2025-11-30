import { Task } from "./task/Task.model";

export let allTasks: Task[] = [
  {
    id: 't1',
    userId: 'u1',
    title: 'Fix sign in error',
    dueDate: "12-30-2025",
    summary: 'The portal sign in page is been acting up for a while, it need to be fixed ASAP!',
    isCompleted: false,
  },
  {
    id: 't2',
    userId: 'u2',
    title: 'Update user profile UI',
    dueDate: "11-30-2025",
    summary: 'Revamp the user profile section to match the new design guidelines and improve responsiveness.',
    isCompleted: false,
  },
  {
    id: 't3',
    userId: 'u3',
    title: 'Optimize dashboard performance',
    dueDate: "12-05-2025",
    summary: 'Dashboard is loading slowly; investigate and optimize API calls and rendering logic.',
    isCompleted: false,
  },
  {
    id: 't4',
    userId: 'u3',
    title: 'Implement dark mode',
    dueDate: "12-10-2025",
    summary: 'Add support for dark mode across the application using Angular theming.',
    isCompleted: false,
  },
  {
    id: 't5',
    userId: 'u5',
    title: 'Fix mobile navigation bug',
    dueDate: "12-15-2025",
    summary: 'Navigation drawer doesn’t close properly on smaller screens. Needs urgent fix.',
    isCompleted: false,
  }
];

