import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class Admin {
   newName='';
   newRole='';
   searchText='';
   editingUserId: number | null = null;
   editName='';
   editRole='';

 
 



    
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
filteredUsers = this.users;

deleteUser(id: number){

  this.users = this.users.filter(user => user.id !== id);
  localStorage.setItem('users', JSON.stringify(this.users));

}

  constructor(private router: Router) {

  const savedUsers = localStorage.getItem('users');

  if (savedUsers) {

    this.users = JSON.parse(savedUsers);

    this.filteredUsers = this.users;

  }

}

  logout() {

  this.router.navigate(['']);

}
editUser(user: any) {

  const updatedName = prompt('Enter new name', user.name);

  const updatedRole = prompt('Enter new role', user.role);

  if (updatedName && updatedRole) {

    user.name = updatedName;

    user.role = updatedRole;
    localStorage.setItem('users', JSON.stringify(this.users));

  }

}
saveEdit(user: any) {

  user.name = this.editName;

  user.role = this.editRole;

  this.editingUserId = null;

  localStorage.setItem('users', JSON.stringify(this.users));

}

addUser(){

  const newUser = {

    id: this.users.length + 1,

    name: this.newName,

    role: this.newRole

  };

  this.users.push(newUser);
  localStorage.setItem('users', JSON.stringify(this.users));

  this.newName = '';

  this.newRole = '';
  

}
searchUser() {

  this.filteredUsers = this.users.filter(user =>

    user.name.toLowerCase().includes(this.searchText.toLowerCase())

  );

}
}