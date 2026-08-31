import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface CategoryModel {
  categoryId: number;
  categoryName: string;
  categoryLogo?: string;
}

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './category.html',
  styleUrls: ['./category.css'],
})
export class Category implements OnInit{
  http = inject(HttpClient)

  // signal-based store for list
  categories: WritableSignal<CategoryModel[]> = signal([])

  // template-driven form model (keeps form binding simple)
  categoryForm: CategoryModel = { categoryId: 0, categoryName: '', categoryLogo: '' }

  // view model for the View modal
  viewModel: CategoryModel | null = null

  ngOnInit(): void {
    this.getAllCategory()
  }

  getAllCategory(){
    this.http.get<CategoryModel[]>('/api/categoryMaster/getCategories').subscribe({
      next: (res) => this.categories.set(res || []),
      error: () => this.categories.set([])
    })
  }

  onAdd(){
    this.categoryForm = { categoryId: 0, categoryName: '', categoryLogo: '' }
  }

  onEdit(item: CategoryModel){
    // clone to avoid two-way editing while modal is open
    this.categoryForm = { ...item }
  }

  saveCategory(){
    if (!this.categoryForm.categoryId || this.categoryForm.categoryId === 0) {
      // create
      this.http.post('/api/categoryMaster/createNewCategory', this.categoryForm)
        .subscribe({ next: () => this.getAllCategory(), error: () => this.getAllCategory() })
    } else {
      // update
      const id = this.categoryForm.categoryId;
      this.http.put(`/api/categoryMaster/updateCategory?id=${id}`, this.categoryForm)
        .subscribe({ next: () => this.getAllCategory(), error: () => this.getAllCategory() })
    }
  }

  onView(item: CategoryModel){
    this.viewModel = item
  }

  onPrepareDelete(id: number){
    this.categoryForm = { categoryId: id, categoryName: '', categoryLogo: '' }
  }

  deleteCategory(){
    const id = this.categoryForm.categoryId
    if (!id) return
    // API route appears to be DeleteCategorybyId expecting id as query param
    this.http.delete(`/api/categoryMaster/DeleteCategorybyId?id=${id}`)
      .subscribe({ next: () => this.getAllCategory(), error: () => this.getAllCategory() })
  }
}
