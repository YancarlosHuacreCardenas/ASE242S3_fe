import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductSale } from '../../model/productsale.model';
import { Category } from '../../model/category.model';
import { CategoryService } from '../../services/category.service';

@Component({
  selector: 'app-productsale-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './productsale-form.html',
  styleUrls: ['./productsale-form.css'],
})
export class ProductSaleFormComponent implements OnInit, OnChanges {
  @Input() mode: 'create' | 'edit' | null = 'create';
  @Input() product: ProductSale | null = null;

  @Output() save = new EventEmitter<any>();
  @Output() cancel = new EventEmitter<void>();

  categories: Category[] = [];

  form = {
    categoryId: 1,
    productName: '',
    description: '',
    price: 0,
    availableStock: 0,
    unitMeansurement: '',
  };

  errors: { [key: string]: string } = {};

  constructor(private categoryService: CategoryService) {}

  get isEdit(): boolean { return this.mode === 'edit'; }
  get title(): string { return this.isEdit ? 'Editar Producto' : 'Nuevo Producto'; }
  get subtitle(): string { return this.isEdit ? 'Actualice los datos del producto' : 'Complete los datos del nuevo producto'; }
  get saveLabel(): string { return this.isEdit ? 'Actualizar' : 'Registrar Producto'; }

  ngOnInit(): void {
    this.cargarCategorias();
    this.fillForm();
  }

  ngOnChanges(c: SimpleChanges): void {
    if (c['product'] || c['mode']) this.fillForm();
  }

  cargarCategorias() {
    this.categoryService.listar().subscribe({
      next: (data) => this.categories = data,
      error: (err) => console.error('Error al cargar categorías', err)
    });
  }

  private fillForm(): void {
    if (this.isEdit && this.product) {
      this.form = {
        categoryId: this.product.category.categoryId,
        productName: this.product.productName,
        description: this.product.description || '',
        price: this.product.price,
        availableStock: this.product.availableStock,
        unitMeansurement: this.product.unitMeansurement,
      };
    } else {
      this.form = {
        categoryId: 1,
        productName: '',
        description: '',
        price: 0,
        availableStock: 0,
        unitMeansurement: '',
      };
    }
    this.errors = {};
  }

  validate(): boolean {
    this.errors = {};
    if (!this.form.productName.trim()) this.errors['productName'] = 'El nombre es requerido';
    if (this.form.price <= 0) this.errors['price'] = 'El precio debe ser mayor a 0';
    if (this.form.availableStock < 0) this.errors['availableStock'] = 'El stock no puede ser negativo';
    if (!this.form.unitMeansurement.trim()) this.errors['unitMeansurement'] = 'La unidad es requerida';
    return Object.keys(this.errors).length === 0;
  }

  onSave(): void {
    if (!this.validate()) return;
    this.save.emit({ ...this.form });
  }

  onCancel(): void {
    this.cancel.emit();
  }
}
