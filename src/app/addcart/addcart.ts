import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-addcart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './addcart.html',
  styleUrl: './addcart.css'
})
export class AddCart {

  items: any[] = [];
  total: number = 0;

  constructor(private cartService: CartService) {}

  ngOnInit() {      
    this.loadCart();
  }         

  loadCart() {
    this.items = this.cartService.getCartItems();
    this.total = this.cartService.getTotal();
  }

  increaseQty(id: number) {
    const item = this.items.find(i => i.id === id);
    if (item) {
      item.quantity++;
      this.loadCart();
    }
  }

  decreaseQty(id: number) {
    this.cartService.removeOne(id);
    this.loadCart();
  }

  removeItem(id: number) {
    this.cartService.removeItem(id);
    this.loadCart();
  }

  clearCart() {
    this.cartService.clearCart();
    this.loadCart();
  }
}
