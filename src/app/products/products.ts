import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../cart.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [CommonModule, RouterLink],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {

  products = [
    { id: 1, name: 'Laptop', price: 35000 },
    { id: 2, name: 'Headphones', price: 1500 },
    { id: 3, name: 'Keyboard', price: 700 },
    { id: 4, name: 'speaker', price: 7989 },
    { id: 5, name: 'Mobile Phone', price: 19999 },
    { id: 6, name: 'Mouse', price: 499 },
    { id: 6, name: 'Earphones', price: 789 }
  ];

  constructor(private cartService: CartService) { }

  add(product: any) {

    this.cartService.addToCart(product);

    alert(product.name + ' added to cart');
  }

}
