import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  constructor(private router: Router) {}
  email:String=''
  password:string=''
  user:any={}
  login(){
    this.user=JSON.parse(sessionStorage.getItem("userDetails")||"")

    if(this.user.email==this.email ){
      if(this.password==this.user.password){ 
        alert("Login Success")
    this.router.navigate(['/cal']);
      }else
        {
          alert("Invalid Password")
        }
  }else{
      alert(`no user found on this email:${this.email}`)
    }
  }
}
