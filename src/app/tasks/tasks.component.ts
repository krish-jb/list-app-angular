import { Component, Input } from '@angular/core';
import { TaskComponent } from './task/task';
import { allTasks } from './dummy_tasks';
import { AddtaskModal } from './addtask-modal/addtask-modal';
import { type Task } from './task/Task.model';
import { TasksService } from './tasks.service';


@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [TaskComponent, AddtaskModal],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
})
export class TasksComponent {
  @Input() name?: string;
  @Input({ required: true }) selectedUserId!: string;
  isTaskModalOpen = false;

  constructor(private taskService: TasksService) {}

  get selectedUserTask(): Task[] {
    return this.taskService.selectedUserTask(this.selectedUserId);
  }

  toggleTaskModal() {
    this.isTaskModalOpen = !this.isTaskModalOpen;
  };

  addNewTask(task: Task) {
    allTasks.push({...task, userId: this.selectedUserId});
    this.isTaskModalOpen = false;
  }
}