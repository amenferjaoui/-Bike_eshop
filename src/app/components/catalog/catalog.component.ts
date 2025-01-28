import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Bike } from '../../models/bike';
import { Accessory } from '../../models/accessory';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.css'
})
export class CatalogComponent implements OnInit {
  bikes: Bike[] = [];
  accessories: Accessory[] = [];
  selectedCategory: string = '';
  minPrice: number = 0;
  maxPrice: number = 10000;
  showOnlyAccessories: boolean = false;
  searchQuery: string = '';

  constructor(
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getBikes().subscribe(bikes => this.bikes = bikes);
    this.productService.getAccessories().subscribe(accessories => this.accessories = accessories);
  }

  getFilteredBikes(): Bike[] {
    return this.bikes.filter(bike => 
      (!this.selectedCategory || bike.category === this.selectedCategory) &&
      bike.price >= this.minPrice &&
      bike.price <= this.maxPrice &&
      (!this.searchQuery || 
        bike.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        bike.description.toLowerCase().includes(this.searchQuery.toLowerCase()))
    );
  }

  getFilteredAccessories(): Accessory[] {
    return this.accessories.filter(acc =>
      acc.price >= this.minPrice &&
      acc.price <= this.maxPrice &&
      (!this.searchQuery || 
        acc.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        acc.description.toLowerCase().includes(this.searchQuery.toLowerCase()))
    );
  }

  addToCart(item: Bike | Accessory, type: 'bike' | 'accessory') {
    this.cartService.addToCart(item, type);
  }
}
