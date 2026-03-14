import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user.component.html',
  styleUrls: ['./user.css']
})
export class UserComponent {
  user: User = new User();
  users: User[] = [];
  editing = false;

  constructor(private userService: UserService) { }

  saveUser() {
    if (this.editing) {
      this.userService.updateUser(this.user).subscribe(() => {
        this.loadUsers();
        this.user = new User();
        this.editing = false;
      });
    } else {
      this.userService.addUser(this.user).subscribe(() => {
        this.loadUsers();
        this.user = new User();
      });
    }
  }

  loadUsers() {
    this.userService.getUsers().subscribe(data => {
      this.users = data;
    });
  }

  editUser(u: User) {
    this.user = { ...u };
    this.editing = true;
  }

  deleteUser(u: User) {
    this.userService.deleteUser(u).subscribe(() => {
      this.loadUsers();
    });
  }
}