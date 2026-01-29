import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  constructor(private router: Router) {}
  // two way data BINDING
  user:any={
username:'',
 email:'',
 password:''
  }
 

 register(){
  if(this.user.username && this.user.email && this.user.password){
    alert("Registration successful");
    sessionStorage.setItem("userDetails",JSON.stringify(this.user))
      this.router.navigate(['/login']);

    
  }else{
    alert("Please fill the form");
  }
 }
}
