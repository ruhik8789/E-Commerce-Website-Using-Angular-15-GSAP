import { Component, OnInit, AfterViewInit, ElementRef } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { Cart } from '../../models/product.model';
import { Observable } from 'rxjs';
import { gsap } from 'gsap';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit, AfterViewInit {
  cart$: Observable<Cart>;
  isMenuOpen = false;

  constructor(
    private router: Router,
    private cartService: CartService,
    private elementRef: ElementRef
  ) {
    this.cart$ = this.cartService.cart$;
  }

  ngOnInit(): void {
  }

  ngAfterViewInit(): void {
    this.initHeaderAnimations();
  }

  initHeaderAnimations(): void {
    const header = this.elementRef.nativeElement.querySelector('.header');
    const logo = this.elementRef.nativeElement.querySelector('.logo');
    const nav = this.elementRef.nativeElement.querySelector('.nav-desktop');
    const cart = this.elementRef.nativeElement.querySelector('.cart-icon');

    // Initial header animation
    gsap.from(header, { duration: 0.8, y: -100, ease: "power3.out" });
    gsap.from(logo, { duration: 1, x: -50, opacity: 0, ease: "power3.out", delay: 0.2 });
    gsap.from(nav, { duration: 1, y: -30, opacity: 0, ease: "power3.out", delay: 0.4 });
    gsap.from(cart, { duration: 1, x: 50, opacity: 0, ease: "power3.out", delay: 0.6 });

    // Cart icon animation when items are added
    this.cart$.subscribe(cart => {
      if (cart.itemCount > 0) {
        const cartCount = this.elementRef.nativeElement.querySelector('.cart-count');
        if (cartCount) {
          gsap.from(cartCount, { 
            duration: 0.5, 
            scale: 1.5, 
            ease: "back.out(1.7)",
            onComplete: () => {
              gsap.to(cartCount, { duration: 0.3, scale: 1, ease: "power2.out" });
            }
          });
        }
      }
    });
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  navigateToProducts(category?: string): void {
    if (category) {
      this.router.navigate(['/products', category]);
    } else {
      this.router.navigate(['/products']);
    }
    this.isMenuOpen = false;
  }

  navigateToCart(): void {
    this.router.navigate(['/cart']);
    this.isMenuOpen = false;
  }

  navigateToHome(): void {
    this.router.navigate(['/']);
    this.isMenuOpen = false;
  }
}
