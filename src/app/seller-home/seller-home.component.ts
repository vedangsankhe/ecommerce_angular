import { Component } from '@angular/core';
import { product } from '../data-type';
import { ProductService } from '../services/product.service';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faTrash, faEdit } from '@fortawesome/free-solid-svg-icons';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-seller-home',
  imports: [CommonModule, FontAwesomeModule, RouterLink],
  templateUrl: './seller-home.component.html',
  styleUrl: './seller-home.component.css'
})
export class SellerHomeComponent {

  productList: undefined | product[ ];

  productMessage: undefined | string;

  icon = faTrash;

  editIcon = faEdit;

  constructor(private product: ProductService) { }
   



  ngOnInit(): void {
     this.list();
  }

  deleteProduct(id: string){
    console.warn("test id",id)
    this.product.deleteProduct(id).subscribe((result) =>{
      if(result){
         this.productMessage = "Product is deleted";
         this.list();
      }


    })
    setTimeout(() => {
      this.productMessage=undefined
    }, 3000);

  }

  list(){
   this.product.productList().subscribe((result) => {
      console.warn(result)
      this.productList= result
    })
  }

}
