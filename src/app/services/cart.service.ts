import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Cart, CartItem, Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartSubject = new BehaviorSubject<Cart>({
    items: [],
    total: 0,
    itemCount: 0
  });

  public cart$ = this.cartSubject.asObservable();

  constructor() { }

  addToCart(product: Product, selectedSize: string, selectedColor: string, quantity: number = 1): void {
    const currentCart = this.cartSubject.value;
    const existingItem = currentCart.items.find(
      item => item.product.id === product.id && 
              item.selectedSize === selectedSize && 
              item.selectedColor === selectedColor
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      currentCart.items.push({
        product,
        quantity,
        selectedSize,
        selectedColor
      });
    }

    this.updateCartTotals(currentCart);
  }

  removeFromCart(itemId: number): void {
    const currentCart = this.cartSubject.value;
    currentCart.items = currentCart.items.filter(item => item.product.id !== itemId);
    this.updateCartTotals(currentCart);
  }

  updateQuantity(itemId: number, quantity: number): void {
    const currentCart = this.cartSubject.value;
    const item = currentCart.items.find(item => item.product.id === itemId);
    
    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(itemId);
      } else {
        item.quantity = quantity;
        this.updateCartTotals(currentCart);
      }
    }
  }

  clearCart(): void {
    this.cartSubject.next({
      items: [],
      total: 0,
      itemCount: 0
    });
  }

  private updateCartTotals(cart: Cart): void {
    cart.total = cart.items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
    cart.itemCount = cart.items.reduce((count, item) => count + item.quantity, 0);
    this.cartSubject.next(cart);
  }

  getCart(): Cart {
    return this.cartSubject.value;
  }
}
