import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task } from "./Task.model";
import { Card } from '../../shared/card/card';
import { DatePipe } from '@angular/common';
import { TasksService } from '../tasks.service';

@Component({
  selector: 'app-task',
  standalone: true,
  templateUrl: './task.html',
  styleUrl: './task.css',
  imports: [Card, DatePipe]
})
export class TaskComponent {
  @Input({ required: true}) task!: Task;
  @Output() toggleStatus = new EventEmitter<string>();
  constructor(private taskService: TasksService) {}

  onCompleteTask() {
    this.taskService.toggleTaskStatus(this.task.id, this.task.userId);
  }
}