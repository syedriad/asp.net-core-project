import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface ProductModel {
  productId: number;
  catId: number;
  productName: string;
  shortName?: string;
  price?: number;
  description?: string;
  createdDate?: string | null;
  modifiedDate?: string | null;
}

interface CategoryModel {
  categoryId: number;
  categoryName: string;
}

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product.html',
  styleUrls: ['./product.css'],
})
export class Product implements OnInit {
  http = inject(HttpClient)

  products: WritableSignal<ProductModel[]> = signal([])
  categories: WritableSignal<CategoryModel[]> = signal([])
  errorMessage: WritableSignal<string | null> = signal(null)

  productForm: ProductModel = {
    productId: 0,
    catId: 0,
    productName: '',
    shortName: '',
    price: 0,
    description: '',
    createdDate: null,
    modifiedDate: null,
  }

  viewModel: ProductModel | null = null

  ngOnInit(): void {
    this.getAllProducts()
    this.getAllCategories()
  }

getAllProducts() {
  this.http.get<any>('/api/products/getAllProducts').subscribe({
    next: (res) => this.products.set(res.data || res.result || res || []),
    error: (err) => {
      console.error('API Error:', err);
      this.products.set([]);
    }
  });
}

  getAllCategories(){
    this.http.get<CategoryModel[]>('/api/categoryMaster/getCategories').subscribe({
      next: res => this.categories.set(res || []),
      error: () => this.categories.set([])
    })
  }

  onAdd(){
    this.productForm = { productId:0, catId:0, productName:'', shortName:'', price:0, description:'', createdDate: null, modifiedDate: null }
  }

  onEdit(p: ProductModel){
    this.productForm = { ...p }
  }

  saveProduct(){
    if (!this.productForm.productId || this.productForm.productId === 0){
      console.debug('Creating product', this.productForm)
      this.http.post('/api/products/createNewProduct', this.productForm)
        .subscribe({ next: (res) => { console.debug('Create response', res); this.errorMessage.set(null); this.getAllProducts() }, error: (err:any) => { console.error('Create error', err); const msg = err?.error?.message || err?.message || 'Create failed'; this.errorMessage.set(msg); this.getAllProducts() } })
    } else {
      const id = this.productForm.productId;
      console.debug('Updating product', id, this.productForm)
      this.http.put(`/api/products/updateProduct?id=${id}`, this.productForm)
        .subscribe({ next: (res) => { console.debug('Update response', res); this.errorMessage.set(null); this.getAllProducts() }, error: (err:any) => { console.error('Update error', err); const msg = err?.error?.message || err?.message || 'Update failed'; this.errorMessage.set(msg); this.getAllProducts() } })
    }
  }

  onView(p: ProductModel){
    this.viewModel = p
  }

  onPrepareDelete(id: number){
    this.productForm.productId = id
  }

  deleteProduct(){
    const id = this.productForm.productId
    if (!id) return
    this.http.delete(`/api/products/DeleteProduct?id=${id}`)
      .subscribe({ next: () => this.getAllProducts(), error: () => this.getAllProducts() })
  }
}
