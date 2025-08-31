import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SellerService } from '../services/seller.service';
import { Router } from '@angular/router';
import { signUp } from '../data-type';

@Component({
  selector: 'app-seller-auth',
  imports: [FormsModule, CommonModule],
  templateUrl: './seller-auth.component.html',
  styleUrl: './seller-auth.component.css'
})
export class SellerAuthComponent {

  showLogin = false;
  authError: string= ''

  constructor(private seller: SellerService, private router: Router) { }

  

  ngOnInit(): void {
    this.seller.reloadSeller()

    // const sellerData = localStorage.getItem('seller');
    // if (sellerData) {
    //   this.router.navigate(['/seller-home']);
    // }
  }

  signUp(data: signUp): void {
    this.seller.userSignUp(data)

  }

  login(data: signUp): void {
    this.authError = "";
    // console.warn(data);
    this.seller.userLogin(data)
    this.seller.isLoginError.subscribe((isError)=>{
      if(isError){
        this.authError="User email or password is not correct"
      }
    })

  }

  openLogin() {
    this.showLogin = true;
  }

  openSignUp(){
    this.showLogin = false;
  }
}
