import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../env/environment';
import { User } from '../interfaces/user.interface';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  localStorageKey: string = 'thread_user';
  constructor(private http: HttpClient) {}

  createUser(name: string) {
    return this.http.post<User>(`${environment.apiBaseUrl}/users`, {name: name});
  }

  saveToLocalStorage(user: User) {
    localStorage.setItem(this.localStorageKey, JSON.stringify(user));
  }

  getUserFromStorage() {
    const localUser = localStorage.getItem(this.localStorageKey);
    return localUser ? JSON.parse(localUser) : null;
  }
}
