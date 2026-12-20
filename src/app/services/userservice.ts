import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IUser } from '../interfaces/IUser';

@Injectable({
  providedIn: 'root',
})
export class Userservice {
  constructor(private httpClient:HttpClient){}

  getUsers(){
    const url = "http://localhost:3000/users";
    return this.httpClient.get<IUser[]>(url);
  }
}
