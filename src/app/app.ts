import { Component, signal } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { UserService } from './service/user';
import { User } from './interfaces/user.interface';

@Component({
  selector: 'app-root',
  imports: [RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('threads-fe');
  constructor(private userService: UserService) {
    const user = localStorage.getItem('thread_user');
    if (!user) {
      const randomNum = Math.ceil(Math.random() * 4000 + 1000);
      const user_name = `USER_${randomNum}`
      this.userService.createUser(user_name).subscribe((user: User) => {
        this.userService.saveToLocalStorage(user);
      }) 
    }
  }
}
