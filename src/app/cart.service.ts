import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  cartItems: any[] = [];

  addToCart(product: any) {
    const item = this.cartItems.find(p => p.id === product.id);

    if (item) {
      item.quantity += 1;
    } else {

      this.cartItems.push
        ({
          ...product,
          quantity: 1
        });
    }
  }

  removeOne(productId: number) {
    const item = this.cartItems.find(p => p.id === productId);

    if (!item) return;



    if (item.quantity > 1) {
      item.quantity -= 1;
    } else {
      this.cartItems = this.cartItems.filter(p => p.id !== productId);
    }
  }



  removeItem(productId: number) {
    this.cartItems = this.cartItems.filter(p => p.id !== productId);
  }

  clearCart() {

    this.cartItems = [];
  }


  getCartItems() {

    return this.cartItems;
  }


  getTotal() {
    return this.cartItems


      .reduce((acc, item) => acc + (item.price * item.quantity), 0);
  }
}
