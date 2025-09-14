import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PRODUCTS } from '../../data/products.data';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  selectedCategory: string = '';
  selectedSubcategory: string = '';
  selectedSort: string = 'name';
  searchTerm: string = '';
  priceRange: { min: number; max: number } = { min: 0, max: 1000 };
  selectedColors: string[] = [];
  selectedSizes: string[] = [];

  categories = [
    { value: '', label: 'All Categories' },
    { value: 'men', label: "Men's Clothing" },
    { value: 'women', label: "Women's Clothing" }
  ];

  subcategories = [
    { value: '', label: 'All Subcategories' },
    { value: 'shirts', label: 'Shirts' },
    { value: 'pants', label: 'Pants' },
    { value: 'dresses', label: 'Dresses' },
    { value: 'jeans', label: 'Jeans' },
    { value: 'blazers', label: 'Blazers' },
    { value: 'blouses', label: 'Blouses' },
    { value: 'cardigans', label: 'Cardigans' },
    { value: 'leggings', label: 'Leggings' },
    { value: 'jackets', label: 'Jackets' },
    { value: 'skirts', label: 'Skirts' },
    { value: 'tops', label: 'Tops' },
    { value: 'shorts', label: 'Shorts' },
    { value: 'sweatshirts', label: 'Sweatshirts' }
  ];

  sortOptions = [
    { value: 'name', label: 'Name A-Z' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'newest', label: 'Newest First' }
  ];

  allColors: string[] = [];
  allSizes: string[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.products = PRODUCTS;
    this.extractFilters();
    this.applyFilters();
    this.setupRouteParams();
  }

  setupRouteParams(): void {
    this.route.params.subscribe(params => {
      if (params['category']) {
        this.selectedCategory = params['category'];
        this.applyFilters();
      }
    });
  }

  extractFilters(): void {
    // Extract unique colors and sizes from all products
    const colors = new Set<string>();
    const sizes = new Set<string>();

    this.products.forEach(product => {
      product.colors.forEach(color => colors.add(color));
      product.sizes.forEach(size => sizes.add(size));
    });

    this.allColors = Array.from(colors).sort();
    this.allSizes = Array.from(sizes).sort();
  }

  applyFilters(): void {
    let filtered = [...this.products];

    // Category filter
    if (this.selectedCategory) {
      filtered = filtered.filter(product => product.category === this.selectedCategory);
    }

    // Subcategory filter
    if (this.selectedSubcategory) {
      filtered = filtered.filter(product => product.subcategory === this.selectedSubcategory);
    }

    // Search filter
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term) ||
        product.tags.some(tag => tag.toLowerCase().includes(term))
      );
    }

    // Price range filter
    filtered = filtered.filter(product =>
      product.price >= this.priceRange.min && product.price <= this.priceRange.max
    );

    // Color filter
    if (this.selectedColors.length > 0) {
      filtered = filtered.filter(product =>
        product.colors.some(color => this.selectedColors.includes(color))
      );
    }

    // Size filter
    if (this.selectedSizes.length > 0) {
      filtered = filtered.filter(product =>
        product.sizes.some(size => this.selectedSizes.includes(size))
      );
    }

    // Sort
    this.sortProducts(filtered);

    this.filteredProducts = filtered;
  }

  sortProducts(products: Product[]): void {
    switch (this.selectedSort) {
      case 'name':
        products.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'price-low':
        products.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        products.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        products.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        products.sort((a, b) => {
          if (a.isNew && !b.isNew) return -1;
          if (!a.isNew && b.isNew) return 1;
          return 0;
        });
        break;
    }
  }

  onCategoryChange(): void {
    this.selectedSubcategory = '';
    this.applyFilters();
  }

  onColorToggle(color: string): void {
    const index = this.selectedColors.indexOf(color);
    if (index > -1) {
      this.selectedColors.splice(index, 1);
    } else {
      this.selectedColors.push(color);
    }
    this.applyFilters();
  }

  onSizeToggle(size: string): void {
    const index = this.selectedSizes.indexOf(size);
    if (index > -1) {
      this.selectedSizes.splice(index, 1);
    } else {
      this.selectedSizes.push(size);
    }
    this.applyFilters();
  }

  clearFilters(): void {
    this.selectedCategory = '';
    this.selectedSubcategory = '';
    this.searchTerm = '';
    this.priceRange = { min: 0, max: 1000 };
    this.selectedColors = [];
    this.selectedSizes = [];
    this.selectedSort = 'name';
    this.applyFilters();
  }

  navigateToProduct(productId: number): void {
    this.router.navigate(['/product', productId]);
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
