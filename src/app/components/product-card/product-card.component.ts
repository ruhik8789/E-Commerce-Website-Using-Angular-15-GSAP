import { Component, Input, Output, EventEmitter, ElementRef, AfterViewInit } from '@angular/core';
import { Product } from '../../models/product.model';
import { gsap } from 'gsap';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent implements AfterViewInit {
  @Input() product!: Product;
  @Output() productClick = new EventEmitter<number>();

  constructor(private elementRef: ElementRef) {}

  ngAfterViewInit(): void {
    this.initHoverAnimations();
  }

  initHoverAnimations(): void {
    const card = this.elementRef.nativeElement.querySelector('.product-card');
    const image = this.elementRef.nativeElement.querySelector('.product-image img');
    const info = this.elementRef.nativeElement.querySelector('.product-info');

    // Hover animations
    card.addEventListener('mouseenter', () => {
      gsap.to(card, { duration: 0.3, scale: 1.02, ease: "power2.out" });
      gsap.to(image, { duration: 0.3, scale: 1.1, ease: "power2.out" });
      gsap.to(info, { duration: 0.3, y: -5, ease: "power2.out" });
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, { duration: 0.3, scale: 1, ease: "power2.out" });
      gsap.to(image, { duration: 0.3, scale: 1, ease: "power2.out" });
      gsap.to(info, { duration: 0.3, y: 0, ease: "power2.out" });
    });
  }

  onProductClick(): void {
    this.productClick.emit(this.product.id);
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
