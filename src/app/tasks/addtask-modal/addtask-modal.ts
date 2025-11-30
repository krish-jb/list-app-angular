import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { type Task } from '../task/Task.model';
import { TasksService } from '../tasks.service';

@Component({
  selector: 'app-addtask-modal',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './addtask-modal.html',
  styleUrl: './addtask-modal.css',
})
export class AddtaskModal {
  @Input() userId!: string;
  @Output() close = new EventEmitter<void>();

  enteredDate: string = '';
  enteredTitle: string = '';
  enteredSummary: string = '';

  constructor(private taskService: TasksService) {}

  onClose() {
    this.close.emit();
  }

  onSubmit() {
    if (!(this.enteredTitle && this.enteredSummary && this.enteredDate)) {
      console.error("Please fill all fields!");
      return;
    }
    const newTask = {
      id: crypto.randomUUID(),
      userId: "",
      title: this.enteredTitle,
      dueDate: this.enteredDate,
      summary: this.enteredSummary,
      isCompleted: false
    };

    this.taskService.addTask(newTask, this.userId);
    this.close.emit();
  }
}