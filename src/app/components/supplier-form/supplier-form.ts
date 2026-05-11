import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule }  from '@angular/forms';
import { Supplier }     from '../../model/supplier.model';

@Component({
  selector: 'app-supplier-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './supplier-form.html',
  styleUrls: ['./supplier-form.css'],
})
export class SupplierFormComponent implements OnInit, OnChanges {

  @Input() mode: 'create' | 'edit' | null = 'create';
  @Input() supplier: Supplier | null = null;

  @Output() save   = new EventEmitter<any>();
  @Output() cancel = new EventEmitter<void>();

  form = {
    companyName: '',
    ruc:         '',
    phone:       '',
    email:       '',
    address:     '',
    ubigeoCode:  150101,
    status:      'activo',
  };

  errors: { [key: string]: string } = {};

  get isEdit(): boolean { return this.mode === 'edit'; }
  get title():  string  { return this.isEdit ? 'Editar Proveedor' : 'Nuevo Proveedor'; }
  get subtitle(): string { return this.isEdit ? 'Actualiza los datos del proveedor' : 'Complete los datos del proveedor'; }
  get saveLabel(): string { return this.isEdit ? 'Actualizar' : 'Registrar Proveedor'; }

  ngOnInit(): void    { this.fillForm(); }
  ngOnChanges(c: SimpleChanges): void {
    if (c['supplier'] || c['mode']) this.fillForm();
  }

  private fillForm(): void {
    if (this.isEdit && this.supplier) {
      this.form = {
        companyName: this.supplier.companyName,
        ruc:         this.supplier.ruc,
        phone:       this.supplier.phone,
        email:       this.supplier.email,
        address:     this.supplier.address,
        ubigeoCode:  this.supplier.ubigeo?.ubigeoCode || 150101,
        status:      this.supplier.status,
      };
    } else {
      this.form = {
        companyName: '', ruc: '', phone: '', email: '', address: '',
        ubigeoCode: 150101, status: 'activo'
      };
    }
    this.errors = {};
  }

  validate(): boolean {
    this.errors = {};
    if (!this.form.companyName.trim()) this.errors['companyName'] = 'El nombre es requerido';
    if (!this.form.ruc.trim()) this.errors['ruc'] = 'El RUC es requerido';
    if (!this.form.email.trim()) this.errors['email'] = 'El email es requerido';
    if (!this.form.phone.trim()) this.errors['phone'] = 'El teléfono es requerido';
    if (!this.form.address.trim()) this.errors['address'] = 'La dirección es requerida';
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
