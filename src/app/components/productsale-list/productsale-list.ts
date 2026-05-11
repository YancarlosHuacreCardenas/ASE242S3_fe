import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductSale } from '../../model/productsale.model';
import { ProductSaleFormComponent } from './../productsale-form/productsale-form';
import { ProductSaleService } from '../../services/product-sale.service';
import { CategoryService } from '../../services/category.service';
import { Category } from '../../model/category.model';

@Component({
  selector: 'app-productsale-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductSaleFormComponent],
  templateUrl: './productsale-list.html',
  styleUrls: ['./productsale-list.css'],
})
export class ProductSaleListComponent implements OnInit {
  products: ProductSale[] = [];
  categories: Category[] = [];
  filteredProducts: ProductSale[] = [];
  searchQuery = '';
  filterCategory = '';
  currentPage = 1;
  pageSize = 5;

  modalMode: 'view' | 'create' | 'edit' | 'delete' | null = null;
  selectedProduct: ProductSale | null = null;
  toasts: { id: number, msg: string, type: 'success' | 'error' }[] = [];

  constructor(
    private service: ProductSaleService,
    private categoryService: CategoryService
  ) {}

  ngOnInit() {
    this.cargarCategorias();
    this.cargarProductos();
  }

  cargarCategorias() {
    this.categoryService.listar().subscribe({
      next: (data) => this.categories = data,
      error: (err) => console.error('Error al cargar categorías', err)
    });
  }

  cargarProductos() {
    this.service.listar().subscribe({
      next: (data) => {
        this.products = data;
        this.applyFilters();
      },
      error: (err) => this.showToast('Error al cargar productos', 'error')
    });
  }

  get stats() {
    return {
      total: this.products.length,
      deleted: this.products.filter(p => p.deletedAt).length,
      lowStock: this.products.filter(p => p.availableStock > 0 && p.availableStock < 10).length,
      outOfStock: this.products.filter(p => p.availableStock === 0).length,
      totalStock: this.products.reduce((acc, p) => acc + (p.availableStock || 0), 0),
      avgPrice: this.products.length > 0 
        ? this.products.reduce((acc, p) => acc + (Number(p.price) || 0), 0) / this.products.length 
        : 0
    };
  }

  get paginatedProducts() {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredProducts.slice(start, start + this.pageSize);
  }

  get pageNumbers() {
    const totalPages = Math.ceil(this.filteredProducts.length / this.pageSize);
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  get pageInfo() {
    const start = (this.currentPage - 1) * this.pageSize + 1;
    const end = Math.min(this.currentPage * this.pageSize, this.filteredProducts.length);
    return `Mostrando ${start}-${end} de ${this.filteredProducts.length} resultados`;
  }

  onSearch(query: string) {
    this.searchQuery = query;
    this.applyFilters();
  }

  onFilterCategoryChange() {
    this.applyFilters();
  }

  applyFilters() {
    this.filteredProducts = this.products.filter(p => {
      const matchesSearch = p.productName.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                          (p.description && p.description.toLowerCase().includes(this.searchQuery.toLowerCase()));
      const matchesCat = !this.filterCategory || p.category.categoryId.toString() === this.filterCategory;
      return matchesSearch && matchesCat;
    });
    this.currentPage = 1;
  }

  openCreate() {
    this.selectedProduct = null;
    this.modalMode = 'create';
  }

  openView(id: number) {
    this.selectedProduct = this.products.find(p => p.productsSaleId === id) || null;
    this.modalMode = 'view';
  }

  openEdit(id: number) {
    this.selectedProduct = this.products.find(p => p.productsSaleId === id) || null;
    this.modalMode = 'edit';
  }

  openDelete(id: number) {
    this.selectedProduct = this.products.find(p => p.productsSaleId === id) || null;
    this.modalMode = 'delete';
  }

  closeModal() {
    this.modalMode = null;
    this.selectedProduct = null;
  }

  onSaveProduct(formData: any) {
    const { categoryId, ...rest } = formData;
    const catId = Number(categoryId);

    if (this.modalMode === 'edit' && this.selectedProduct) {
      const productData: ProductSale = {
        ...rest,
        category: { categoryId: catId } as any
      };
      this.service.actualizar(this.selectedProduct.productsSaleId!, productData).subscribe({
        next: () => {
          this.showToast('Producto actualizado correctamente', 'success');
          this.cargarProductos();
          this.closeModal();
        },
        error: () => this.showToast('Error al actualizar producto', 'error')
      });
    } else {
      // Calcular el siguiente ID disponible
      const nextId = this.products.length > 0
        ? Math.max(...this.products.map(p => p.productsSaleId || 0)) + 1
        : 1;
      const productData: ProductSale = {
        ...rest,
        productsSaleId: nextId,
        category: { categoryId: catId } as any
      };
      this.service.guardar(productData).subscribe({
        next: () => {
          this.showToast('Producto creado correctamente', 'success');
          this.cargarProductos();
          this.closeModal();
        },
        error: () => this.showToast('Error al crear producto', 'error')
      });
    }
  }

  onDeleteProduct() {
    if (this.selectedProduct) {
      this.service.eliminarLogico(this.selectedProduct.productsSaleId!).subscribe({
        next: () => {
          this.showToast('Producto eliminado correctamente', 'success');
          this.cargarProductos();
          this.closeModal();
        },
        error: () => this.showToast('Error al eliminar producto', 'error')
      });
    }
  }

  onRestoreProduct(id: number) {
    this.service.restaurar(id).subscribe({
      next: () => {
        this.showToast('Producto restaurado correctamente', 'success');
        this.cargarProductos();
      },
      error: () => this.showToast('Error al restaurar producto', 'error')
    });
  }

  goToPage(page: number) {
    this.currentPage = page;
  }

  formatPrice(monto: number) {
    return new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' }).format(monto);
  }

  getAvatarColor(id: number) {
    const colors = ['purple', 'blue', 'green', 'amber', 'pink'];
    return colors[id % colors.length];
  }

  getInitials(nombre: string) {
    return nombre.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  }

  showToast(msg: string, type: 'success' | 'error') {
    const id = Date.now();
    this.toasts.push({ id, msg, type });
    setTimeout(() => {
      this.toasts = this.toasts.filter(t => t.id !== id);
    }, 3000);
  }
}
