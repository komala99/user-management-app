import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class UserService {

  users = [

    {
      id: 1,
      name: 'Komala',
      role: 'General User'
    },

    {
      id: 2,
      name: 'Rahul',
      role: 'Admin'
    }

  ];

  getUsers(){

    return this.users;

  }

  addUser(user:any){

    this.users.push(user);

  }

  deleteUser(id:number){

    this.users = this.users.filter(user => user.id !== id);

  }

}