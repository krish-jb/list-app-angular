import { Component } from '@angular/core';
import { DUMMY_USERS } from '../dummy-user';

const randIdx = Math.floor(Math.random() * DUMMY_USERS.length);

@Component({
  selector: 'app-user',
  standalone: true,
  templateUrl: './user.component.html',
  styleUrl: './user.component.css',
})
export class UserComponent {
  private index = 0;
  selectedUser = DUMMY_USERS[this.index];

  get imagePath() {
    return `assets/users/${this.selectedUser.avatar}`;
  }

  onProfileClick() {
    this.index = (this.index + 1) % DUMMY_USERS.length;
    this.selectedUser = DUMMY_USERS[this.index];
  }
}
