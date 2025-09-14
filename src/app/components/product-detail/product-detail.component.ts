import { Component, OnInit, AfterViewInit, ElementRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PRODUCTS } from '../../data/products.data';
import { Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss']
})
export class ProductDetailComponent implements OnInit, AfterViewInit {
  product: Product | undefined;
  selectedSize: string = '';
  selectedColor: string = '';
  quantity: number = 1;
  selectedImageIndex: number = 0;
  relatedProducts: Product[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private cartService: CartService,
    private elementRef: ElementRef
  ) {
    gsap.registerPlugin(ScrollTrigger);
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const productId = +params['id'];
      this.product = PRODUCTS.find(p => p.id === productId);
      
      if (this.product) {
        this.selectedSize = this.product.sizes[0] || '';
        this.selectedColor = this.product.colors[0] || '';
        this.loadRelatedProducts();
      }
    });
  }

  ngAfterViewInit(): void {
    this.initProductDetailAnimations();
  }

  initProductDetailAnimations(): void {
    // Product content animation
    gsap.from(this.elementRef.nativeElement.querySelector('.product-content'), {
      duration: 1,
      y: 50,
      opacity: 0,
      ease: "power3.out"
    });

    // Product image animation
    gsap.from(this.elementRef.nativeElement.querySelector('.product-images'), {
      duration: 1.2,
      x: -100,
      opacity: 0,
      ease: "power3.out",
      delay: 0.2
    });

    // Product info animation
    gsap.from(this.elementRef.nativeElement.querySelector('.product-info'), {
      duration: 1.2,
      x: 100,
      opacity: 0,
      ease: "power3.out",
      delay: 0.4
    });

    // Related products animation
    gsap.from(this.elementRef.nativeElement.querySelectorAll('.related-card'), {
      duration: 0.8,
      y: 80,
      opacity: 0,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: {
        trigger: this.elementRef.nativeElement.querySelector('.related-products'),
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse"
      }
    });
  }

  loadRelatedProducts(): void {
    if (!this.product) return;

    this.relatedProducts = PRODUCTS
      .filter(p => p.id !== this.product!.id && p.category === this.product!.category)
      .slice(0, 4);
  }

  selectSize(size: string): void {
    this.selectedSize = size;
  }

  selectColor(color: string): void {
    this.selectedColor = color;
  }

  changeQuantity(change: number): void {
    const newQuantity = this.quantity + change;
    if (newQuantity >= 1 && newQuantity <= 10) {
      this.quantity = newQuantity;
    }
  }

  addToCart(): void {
    if (!this.product || !this.selectedSize || !this.selectedColor) return;

    this.cartService.addToCart(this.product, this.selectedSize, this.selectedColor, this.quantity);
    
    // Show success message (you could implement a toast notification here)
    alert('Product added to cart!');
  }

  buyNow(): void {
    if (!this.product || !this.selectedSize || !this.selectedColor) return;

    this.cartService.addToCart(this.product, this.selectedSize, this.selectedColor, this.quantity);
    this.router.navigate(['/cart']);
  }

  navigateToProduct(productId: number): void {
    this.router.navigate(['/product', productId]);
  }

  goBack(): void {
    this.router.navigate(['/products']);
  }

  getColorValue(color: string): string {
    const colorMap: { [key: string]: string } = {
      'White': '#ffffff',
      'Black': '#000000',
      'Navy': '#000080',
      'Light Blue': '#87ceeb',
      'Dark Blue': '#00008b',
      'Red': '#ff0000',
      'Green': '#008000',
      'Gray': '#808080',
      'Cream': '#f5f5dc',
      'Pink': '#ffc0cb',
      'Yellow': '#ffff00',
      'Purple': '#800080',
      'Burgundy': '#800020',
      'Emerald': '#50c878',
      'Blush': '#f4c2c2',
      'Floral': '#ff69b4',
      'Blue Floral': '#4169e1',
      'Pink Floral': '#ff1493',
      'Charcoal': '#36454f'
    };
    return colorMap[color] || '#cccccc';
  }
}
