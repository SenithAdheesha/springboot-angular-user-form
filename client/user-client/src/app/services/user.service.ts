import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '../models/user';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  baseURL = "http://localhost:8080/api/v1";

  constructor(private http: HttpClient) {}

  getUsers(): Observable<User[]>{
    return this.http.get<User[]>(this.baseURL + "/getusers");
  }

  addUser(user: User){
    return this.http.post(this.baseURL + "/adduser", user);
  }

  updateUser(user: User){
    return this.http.put(this.baseURL + "/updateuser", user);
  }

  deleteUser(user: User){
    return this.http.delete(this.baseURL + "/deleteuser", { body: user });
  }

}
