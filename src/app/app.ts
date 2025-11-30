import { HeaderComponent } from './header/header.component';
import { TasksComponent } from './tasks/tasks.component';
import { UserComponent } from './user/user.component';
import { Component, signal } from '@angular/core';
import { DUMMY_USERS } from './dummy-user';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, UserComponent, TasksComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('whatever-app');
  users = DUMMY_USERS;
  selectUserId?: string;

  get selectedUser() {
    return this.users.find((user) => user.id === this.selectUserId);
  }

  onSelectUser(id: string) {
    this.selectUserId = id;
  }
}