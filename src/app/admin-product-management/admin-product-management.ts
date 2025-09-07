import { Component, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-product-management',
  templateUrl: './admin-product-management.html',
  imports: [CommonModule, FormsModule],
  styleUrls: ['./admin-product-management.css']
})
export class AdminProductManagementComponent implements OnInit {
  products: any[] = [];
  newProduct: any = {
    name: '',
    description: '',
    price: null,
    category: '',
    stock: null,
    sizes: [],
    colors: []
  };
  editingProduct: any = null;
  successMessage: string = '';
  errorMessage: string = '';

  selectedFile: File | null = null;
  editSelectedFile: File | null = null;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe({
      next: (data) => this.products = data,
      error: (error) => console.error('Failed to load products', error)
    });
  }

  onFileSelected(event: any): void {
    this.selectedFile = event.target.files[0];
  }

  onEditFileSelected(event: any): void {
    this.editSelectedFile = event.target.files[0];
  }

  addProduct(): void {
    if (!this.newProduct.name || !this.newProduct.price || !this.newProduct.category || !this.newProduct.stock) {
      this.errorMessage = '❌ Please fill all required fields.';
      return;
    }

    const formData = new FormData();
    formData.append('name', this.newProduct.name);
    formData.append('description', this.newProduct.description);
    formData.append('price', this.newProduct.price.toString());
    formData.append('category', this.newProduct.category);
    formData.append('stock', this.newProduct.stock.toString());
    this.newProduct.sizes.forEach((size: string) => formData.append('sizes[]', size));
    this.newProduct.colors.forEach((color: string) => formData.append('colors[]', color));

    if (this.selectedFile) formData.append('image', this.selectedFile);

    this.productService.createProduct(formData).subscribe({
      next: () => {
        this.successMessage = '✅ Product added successfully!';
        this.loadProducts();
        this.resetNewProduct();
        setTimeout(() => (this.successMessage = ''), 3000);
      },
      error: (error) => {
        this.errorMessage = '❌ Failed to add product.';
        console.error('Failed to add product', error);
      }
    });
  }

  editProduct(product: any): void {
    this.editingProduct = { ...product };
    this.editSelectedFile = null;
  }

  updateProduct(): void {
    if (!this.editingProduct) return;

    const formData = new FormData();
    formData.append('name', this.editingProduct.name);
    formData.append('description', this.editingProduct.description);
    formData.append('price', this.editingProduct.price.toString());
    formData.append('category', this.editingProduct.category);
    formData.append('stock', this.editingProduct.stock.toString());
    this.editingProduct.sizes.forEach((size: string) => formData.append('sizes[]', size));
    this.editingProduct.colors.forEach((color: string) => formData.append('colors[]', color));

    if (this.editSelectedFile) formData.append('image', this.editSelectedFile);

    this.productService.updateProduct(this.editingProduct._id, formData).subscribe({
      next: () => {
        this.successMessage = '✅ Product updated successfully!';
        this.loadProducts();
        this.cancelEdit();
        setTimeout(() => (this.successMessage = ''), 3000);
      },
      error: (error) => {
        this.errorMessage = '❌ Failed to update product.';
        console.error('Failed to update product', error);
      }
    });
  }

  deleteProduct(id: string): void {
    this.productService.deleteProduct(id).subscribe({
      next: () => {
        this.successMessage = '🗑️ Product deleted successfully!';
        this.loadProducts();
        setTimeout(() => (this.successMessage = ''), 3000);
      },
      error: (error) => {
        this.errorMessage = '❌ Failed to delete product.';
        console.error('Failed to delete product', error);
      }
    });
  }

  cancelEdit(): void {
    this.editingProduct = null;
    this.editSelectedFile = null;
  }

  resetNewProduct(): void {
    this.newProduct = {
      name: '',
      description: '',
      price: null,
      category: '',
      stock: null,
      sizes: [],
      colors: []
    };
    this.selectedFile = null;
  }

  addSize(size: string): void {
    if (size && !this.newProduct.sizes.includes(size)) this.newProduct.sizes.push(size);
  }

  removeSize(size: string): void {
    this.newProduct.sizes = this.newProduct.sizes.filter((s: string) => s !== size);
  }

  addColor(color: string): void {
    if (color && !this.newProduct.colors.includes(color)) this.newProduct.colors.push(color);
  }

  removeColor(color: string): void {
    this.newProduct.colors = this.newProduct.colors.filter((c: string) => c !== color);
  }
}
