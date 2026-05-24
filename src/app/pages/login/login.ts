import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrls:[ './login.css']
})
export class Login {

  userId: string = '';
  password: string = '';
  role: string = 'General User';
  showPassword = false;

  constructor(private router: Router) {

  }

 login(){

  if(
    this.userId === 'admin' &&
    this.password === '1234' &&
    this.role === 'Admin'
  ){

    alert('Admin Login Successful');

    this.router.navigate(['/admin']);

  }

  else if(
    this.userId === 'user' &&
    this.password === '1234' &&
    this.role === 'General User'
  ){

    alert('User Login Successful');

    this.router.navigate(['/dashboard']);

  }

  else{

    alert('Invalid Credentials');

  }

}
}