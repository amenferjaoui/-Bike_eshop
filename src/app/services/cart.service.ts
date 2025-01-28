import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Bike } from '../models/bike';
import { Accessory } from '../models/accessory';
import { NotificationService } from './notification.service';

interface CartItem {
  type: 'bike' | 'accessory';
  item: Bike | Accessory;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems = new BehaviorSubject<CartItem[]>([]);
  private readonly CART_STORAGE_KEY = 'shopping-cart';

  constructor(private notificationService: NotificationService) {
    this.loadCartFromStorage();
  }

  private loadCartFromStorage() {
    const savedCart = localStorage.getItem(this.CART_STORAGE_KEY);
    if (savedCart) {
      this.cartItems.next(JSON.parse(savedCart));
    }
  }

  private saveCartToStorage(items: CartItem[]) {
    localStorage.setItem(this.CART_STORAGE_KEY, JSON.stringify(items));
  }

  getCartItems() {
    return this.cartItems.asObservable();
  }

  addToCart(item: Bike | Accessory, type: 'bike' | 'accessory') {
    const currentItems = this.cartItems.value;
    const newItems = [...currentItems, { type, item }];
    this.cartItems.next(newItems);
    this.saveCartToStorage(newItems);
    this.notificationService.showSuccess(`${type === 'bike' ? item.name : item.name} added to cart`);
  }

  removeFromCart(index: number) {
    const currentItems = this.cartItems.value;
    const removedItem = currentItems[index];
    currentItems.splice(index, 1);
    const newItems = [...currentItems];
    this.cartItems.next(newItems);
    this.saveCartToStorage(newItems);
    this.notificationService.showSuccess(`${removedItem.type === 'bike' ? removedItem.item.name : removedItem.item.name} removed from cart`);
  }

  clearCart() {
    this.cartItems.next([]);
    localStorage.removeItem(this.CART_STORAGE_KEY);
    this.notificationService.showSuccess('Cart has been cleared');
  }
}
