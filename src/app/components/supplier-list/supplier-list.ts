import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Supplier } from '../../model/supplier.model';
import { SupplierFormComponent } from '../supplier-form/supplier-form';
import { SupplierService } from '../../services/supplier.service';

@Component({
  selector: 'app-supplier-list',
  standalone: true,
  imports: [CommonModule, FormsModule, SupplierFormComponent],
  templateUrl: './supplier-list.html',
  styleUrls: ['./supplier-list.css'],
})
export class SupplierListComponent implements OnInit {
  suppliers: Supplier[] = [];
  filteredSuppliers: Supplier[] = [];
  searchQuery = '';
  filterEstado = '';
  currentPage = 1;
  pageSize = 5;

  modalMode: 'view' | 'create' | 'edit' | 'delete' | null = null;
  selectedSupplier: Supplier | null = null;
  toasts: { id: number, msg: string, type: 'success' | 'error' }[] = [];

  constructor(private service: SupplierService) {}

  ngOnInit() {
    this.cargarProveedores();
  }

  cargarProveedores() {
    this.service.listar().subscribe({
      next: (data) => {
        this.suppliers = data;
        this.applyFilters();
      },
      error: () => this.showToast('Error al cargar proveedores', 'error')
    });
  }

  get stats() {
    return {
      total: this.suppliers.length,
      activos: this.suppliers.filter(s => s.status === 'activo').length,
      inactivos: this.suppliers.filter(s => s.status !== 'activo').length,
      totalProveedores: this.suppliers.length,
    };
  }

  get paginatedSuppliers() {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredSuppliers.slice(start, start + this.pageSize);
  }

  get pageNumbers() {
    const totalPages = Math.ceil(this.filteredSuppliers.length / this.pageSize);
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  get pageInfo() {
    const start = (this.currentPage - 1) * this.pageSize + 1;
    const end = Math.min(this.currentPage * this.pageSize, this.filteredSuppliers.length);
    return `Mostrando ${start}-${end} de ${this.filteredSuppliers.length} resultados`;
  }

  onSearch(query: string) {
    this.searchQuery = query;
    this.applyFilters();
  }

  onFilterStatusChange() {
    this.applyFilters();
  }

  applyFilters() {
    this.filteredSuppliers = this.suppliers.filter(s => {
      const matchesSearch = s.companyName.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                           s.ruc.includes(this.searchQuery) ||
                           s.email.toLowerCase().includes(this.searchQuery.toLowerCase());
      const matchesEstado = !this.filterEstado || s.status === this.filterEstado;
      return matchesSearch && matchesEstado;
    });
    this.currentPage = 1;
  }

  openCreate() {
    this.selectedSupplier = null;
    this.modalMode = 'create';
  }

  openView(id: number) {
    this.selectedSupplier = this.suppliers.find(s => s.supplierId === id) || null;
    this.modalMode = 'view';
  }

  openEdit(id: number) {
    this.selectedSupplier = this.suppliers.find(s => s.supplierId === id) || null;
    this.modalMode = 'edit';
  }

  openDelete(id: number) {
    this.selectedSupplier = this.suppliers.find(s => s.supplierId === id) || null;
    this.modalMode = 'delete';
  }

  closeModal() {
    this.modalMode = null;
    this.selectedSupplier = null;
  }

  onSaveSupplier(formData: any) {
    const { ubigeoCode, ...rest } = formData;
    const supplierData: any = {
      ...rest,
      ubigeo: { ubigeoCode: Number(ubigeoCode) }
    };

    if (this.modalMode === 'edit' && this.selectedSupplier) {
      this.service.actualizar(this.selectedSupplier.supplierId!, supplierData).subscribe({
        next: () => {
          this.showToast('Proveedor actualizado correctamente', 'success');
          this.cargarProveedores();
          this.closeModal();
        },
        error: () => this.showToast('Error al actualizar proveedor', 'error')
      });
    } else {
      const nextId = this.suppliers.length > 0
        ? Math.max(...this.suppliers.map(s => s.supplierId || 0)) + 1
        : 1;
      supplierData.supplierId = nextId;
      this.service.guardar(supplierData).subscribe({
        next: () => {
          this.showToast('Proveedor creado correctamente', 'success');
          this.cargarProveedores();
          this.closeModal();
        },
        error: () => this.showToast('Error al crear proveedor', 'error')
      });
    }
  }

  onDeleteSupplier() {
    if (this.selectedSupplier) {
      this.service.eliminarLogico(this.selectedSupplier.supplierId!).subscribe({
        next: () => {
          this.showToast('Proveedor eliminado correctamente', 'success');
          this.cargarProveedores();
          this.closeModal();
        },
        error: () => this.showToast('Error al eliminar proveedor', 'error')
      });
    }
  }

  onRestoreSupplier(id: number) {
    this.service.restaurar(id).subscribe({
      next: () => {
        this.showToast('Proveedor restaurado correctamente', 'success');
        this.cargarProveedores();
      },
      error: () => this.showToast('Error al restaurar proveedor', 'error')
    });
  }

  goToPage(page: number) {
    this.currentPage = page;
  }

  getStatusColor(estado: string) {
    return estado === 'activo' ? 'badge-green' : 'badge-gray';
  }

  formatCompras(monto: number) {
    return new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' }).format(monto || 0);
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
