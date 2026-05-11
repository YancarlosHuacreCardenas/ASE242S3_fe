import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Customer } from '../../model/customer.model';
import { CustomerFormComponent } from '../customer-form/customer-form';
import { CustomerService } from '../../services/customer.service';

@Component({
  selector: 'app-customer-list',
  standalone: true,
  imports: [CommonModule, FormsModule, CustomerFormComponent],
  templateUrl: './customer-list.html',
  styleUrls: ['./customer-list.css'],
})
export class CustomerListComponent implements OnInit {
  customers: Customer[] = [];
  filteredCustomers: Customer[] = [];
  searchQuery = '';
  filterTipo = '';
  filterEstado = '';
  currentPage = 1;
  pageSize = 5;

  modalMode: 'view' | 'create' | 'edit' | 'delete' | null = null;
  selectedCustomer: Customer | null = null;
  toasts: { id: number, msg: string, type: 'success' | 'error' }[] = [];

  constructor(private service: CustomerService) {}

  ngOnInit() {
    this.cargarClientes();
  }

  cargarClientes() {
    this.service.listar().subscribe({
      next: (data) => {
        this.customers = data;
        this.applyFilters();
      },
      error: () => this.showToast('Error al cargar clientes', 'error')
    });
  }

  get stats() {
    return {
      total: this.customers.length,
      activos: this.customers.filter(c => c.status === 'activo').length,
      empresas: this.customers.filter(c => c.customerType === 'EMPRESA').length,
      personas: this.customers.filter(c => c.customerType === 'PERSONA').length,
    };
  }

  get paginatedCustomers() {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredCustomers.slice(start, start + this.pageSize);
  }

  get pageNumbers() {
    const totalPages = Math.ceil(this.filteredCustomers.length / this.pageSize);
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  get pageInfo() {
    const start = (this.currentPage - 1) * this.pageSize + 1;
    const end = Math.min(this.currentPage * this.pageSize, this.filteredCustomers.length);
    return `Mostrando ${start}-${end} de ${this.filteredCustomers.length} resultados`;
  }

  onSearch(query: string) {
    this.searchQuery = query;
    this.applyFilters();
  }

  onFilterTypeChange() {
    this.applyFilters();
  }

  onFilterStatusChange() {
    this.applyFilters();
  }

  applyFilters() {
    this.filteredCustomers = this.customers.filter(c => {
      const fullName = (c.customerName + ' ' + (c.customerLastname || '')).toLowerCase();
      const matchesSearch = fullName.includes(this.searchQuery.toLowerCase()) ||
                          c.customerNumber.includes(this.searchQuery) ||
                          c.email.toLowerCase().includes(this.searchQuery.toLowerCase());
      const matchesTipo = !this.filterTipo || c.customerType === this.filterTipo;
      const matchesEstado = !this.filterEstado || c.status === this.filterEstado;
      return matchesSearch && matchesTipo && matchesEstado;
    });
    this.currentPage = 1;
  }

  openCreate() {
    this.selectedCustomer = null;
    this.modalMode = 'create';
  }

  openView(id: number) {
    this.selectedCustomer = this.customers.find(c => c.idCustomer === id) || null;
    this.modalMode = 'view';
  }

  openEdit(id: number) {
    this.selectedCustomer = this.customers.find(c => c.idCustomer === id) || null;
    this.modalMode = 'edit';
  }

  openDelete(id: number) {
    this.selectedCustomer = this.customers.find(c => c.idCustomer === id) || null;
    this.modalMode = 'delete';
  }

  closeModal() {
    this.modalMode = null;
    this.selectedCustomer = null;
  }

  onSaveCustomer(formData: any) {
    const { ubigeoCode, ...rest } = formData;
    const customerData: any = {
      ...rest,
      ubigeo: { ubigeoCode: Number(ubigeoCode) }
    };

    if (this.modalMode === 'edit' && this.selectedCustomer) {
      this.service.actualizar(this.selectedCustomer.idCustomer!, customerData).subscribe({
        next: () => {
          this.showToast('Cliente actualizado correctamente', 'success');
          this.cargarClientes();
          this.closeModal();
        },
        error: () => this.showToast('Error al actualizar cliente', 'error')
      });
    } else {
      const nextId = this.customers.length > 0
        ? Math.max(...this.customers.map(c => c.idCustomer || 0)) + 1
        : 1;
      customerData.idCustomer = nextId;
      this.service.guardar(customerData).subscribe({
        next: () => {
          this.showToast('Cliente creado correctamente', 'success');
          this.cargarClientes();
          this.closeModal();
        },
        error: () => this.showToast('Error al crear cliente', 'error')
      });
    }
  }

  onDeleteCustomer() {
    if (this.selectedCustomer) {
      this.service.eliminarLogico(this.selectedCustomer.idCustomer!).subscribe({
        next: () => {
          this.showToast('Cliente eliminado correctamente', 'success');
          this.cargarClientes();
          this.closeModal();
        },
        error: () => this.showToast('Error al eliminar cliente', 'error')
      });
    }
  }

  onRestoreCustomer(id: number) {
    this.service.restaurar(id).subscribe({
      next: () => {
        this.showToast('Cliente restaurado correctamente', 'success');
        this.cargarClientes();
      },
      error: () => this.showToast('Error al restaurar cliente', 'error')
    });
  }

  goToPage(page: number) {
    this.currentPage = page;
  }

  getTypeColor(tipo: string) {
    return tipo === 'EMPRESA' ? 'badge-purple' : 'badge-amber';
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
