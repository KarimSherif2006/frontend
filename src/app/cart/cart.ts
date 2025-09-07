import { Component, OnInit } from '@angular/core';
import { CartService } from '../services/cart.service';
import { CommonModule } from '@angular/common';
import { Cart } from '../models/types';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.html',
  styleUrls: ['./cart.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class CartComponent implements OnInit {
  cart: Cart | null = null;
  errorMessage = '';

  // order object for the form
  order: any = {
    fullName: '',
    phone: '',
    address: '',
    paymentMethod: 'cash',
    notes: '',
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  };

  orderPlaced = false;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart(): void {
    this.cartService.getCart().subscribe({
      next: (response: Cart) => this.cart = response,
      error: () => this.errorMessage = 'Failed to load cart.'
    });
  }

  removeItem(productId: string): void {
    if (!this.cart) return;
    this.cartService['removeFromCart'](productId).subscribe({
      next: () => {
        this.cart!.items = this.cart!.items.filter(item => item.product._id !== productId);
      },
      error: () => this.errorMessage = 'Failed to remove item from cart.'
    });
  }

  getTotalPrice(): number {
    if (!this.cart || !this.cart.items) return 0;
    return this.cart.items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  }

  placeOrder(): void {
    if (!this.cart || this.cart.items.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    console.log('Order details:', this.order, 'Cart:', this.cart);

    this.cart = null;
    this.orderPlaced = true;
  }
}
