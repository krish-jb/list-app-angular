import { Injectable } from '@angular/core';
import { allTasks } from './dummy_tasks';
import { type Task } from './task/Task.model';

@Injectable({ providedIn: 'root' })
export class TasksService {
  getUserTasks = (userId: string) => allTasks.filter((task) => task.id === userId);

  selectedUserTask = (selectedUserId: string) =>
    allTasks.filter((task) => task.userId === selectedUserId);

  addTask = (task: Task, userId: string) => {
    allTasks.unshift({...task, userId});
  };

  toggleTaskStatus(taskId: string, selectedUserId: string) {
    const task = this
        .selectedUserTask(selectedUserId)
        .find((task) => task.id === taskId);
    if (task) task.isCompleted = !task.isCompleted;
  }
}
