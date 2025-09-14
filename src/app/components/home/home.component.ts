import { Component, OnInit, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { PRODUCTS } from '../../data/products.data';
import { Product } from '../../models/product.model';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, AfterViewInit {
  @ViewChild('heroSection', { static: false }) heroSection!: ElementRef;
  @ViewChild('featuredSection', { static: false }) featuredSection!: ElementRef;
  @ViewChild('categoriesSection', { static: false }) categoriesSection!: ElementRef;
  @ViewChild('saleSection', { static: false }) saleSection!: ElementRef;

  featuredProducts: Product[] = [];
  newArrivals: Product[] = [];
  saleProducts: Product[] = [];

  constructor(private router: Router) {
    gsap.registerPlugin(ScrollTrigger);
  }

  ngOnInit(): void {
    this.loadFeaturedProducts();
  }

  ngAfterViewInit(): void {
    this.initAnimations();
  }

  initAnimations(): void {
    // Hero section animation
    if (this.heroSection) {
      gsap.from(this.heroSection.nativeElement.querySelector('.hero-text'), {
        duration: 1.2,
        y: 100,
        opacity: 0,
        ease: "power3.out"
      });

      gsap.from(this.heroSection.nativeElement.querySelector('.hero-image'), {
        duration: 1.5,
        x: 100,
        opacity: 0,
        ease: "power3.out",
        delay: 0.3
      });

      gsap.from(this.heroSection.nativeElement.querySelector('.hero-buttons'), {
        duration: 1,
        y: 50,
        opacity: 0,
        ease: "power3.out",
        delay: 0.6
      });
    }

    // Featured products animation
    if (this.featuredSection) {
      gsap.from(this.featuredSection.nativeElement.querySelectorAll('.product-card'), {
        duration: 0.8,
        y: 80,
        opacity: 0,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: this.featuredSection.nativeElement,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });
    }

    // Categories animation
    if (this.categoriesSection) {
      gsap.from(this.categoriesSection.nativeElement.querySelectorAll('.category-card'), {
        duration: 1,
        scale: 0.8,
        opacity: 0,
        stagger: 0.2,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: this.categoriesSection.nativeElement,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });
    }

    // Sale section animation
    if (this.saleSection) {
      gsap.from(this.saleSection.nativeElement.querySelector('.sale-text'), {
        duration: 1.2,
        x: -100,
        opacity: 0,
        ease: "power3.out",
        scrollTrigger: {
          trigger: this.saleSection.nativeElement,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });

      gsap.from(this.saleSection.nativeElement.querySelector('.sale-image'), {
        duration: 1.5,
        x: 100,
        opacity: 0,
        ease: "power3.out",
        delay: 0.3,
        scrollTrigger: {
          trigger: this.saleSection.nativeElement,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });
    }
  }

  loadFeaturedProducts(): void {
    // Get featured products (mix of men's and women's)
    this.featuredProducts = PRODUCTS.filter(product => 
      product.rating >= 4.5
    ).slice(0, 6);

    // Get new arrivals
    this.newArrivals = PRODUCTS.filter(product => 
      product.isNew
    ).slice(0, 4);

    // Get sale products
    this.saleProducts = PRODUCTS.filter(product => 
      product.isSale
    ).slice(0, 4);
  }

  navigateToProduct(productId: number): void {
    this.router.navigate(['/product', productId]);
  }

  navigateToCategory(category: string): void {
    this.router.navigate(['/products', category]);
  }

  navigateToAllProducts(): void {
    this.router.navigate(['/products']);
  }
}
