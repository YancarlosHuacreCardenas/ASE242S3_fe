import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule }  from '@angular/forms';
import { Customer }     from '../../model/customer.model';

@Component({
  selector: 'app-customer-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './customer-form.html',
  styleUrls: ['./customer-form.css'],
})
export class CustomerFormComponent implements OnInit, OnChanges {

  @Input() mode: 'create' | 'edit' | null = 'create';
  @Input() customer: Customer | null = null;

  @Output() save   = new EventEmitter<any>();
  @Output() cancel = new EventEmitter<void>();

  form = {
    customerName:     '',
    customerLastname: '',
    customerNumber:   '',
    customerType:     'PERSONA',
    phone:            '',
    email:            '',
    address:          '',
    ubigeoCode:       150101,
    status:           'activo',
  };

  errors: { [key: string]: string } = {};

  get isEdit(): boolean { return this.mode === 'edit'; }
  get title():  string  { return this.isEdit ? 'Editar Cliente' : 'Nuevo Cliente'; }
  get subtitle(): string { return this.isEdit ? 'Actualiza los datos del cliente' : 'Complete los datos del cliente'; }
  get saveLabel(): string { return this.isEdit ? 'Actualizar' : 'Guardar Cliente'; }

  ngOnInit(): void    { this.fillForm(); }
  ngOnChanges(c: SimpleChanges): void {
    if (c['customer'] || c['mode']) this.fillForm();
  }

  private fillForm(): void {
    if (this.isEdit && this.customer) {
      this.form = {
        customerName:     this.customer.customerName,
        customerLastname: this.customer.customerLastname || '',
        customerNumber:   this.customer.customerNumber,
        customerType:     this.customer.customerType,
        phone:            this.customer.phone,
        email:            this.customer.email,
        address:          this.customer.address,
        ubigeoCode:       this.customer.ubigeo?.ubigeoCode || 150101,
        status:           this.customer.status,
      };
    } else {
      this.form = {
        customerName: '', customerLastname: '', customerNumber: '',
        customerType: 'PERSONA', phone: '', email: '', address: '',
        ubigeoCode: 150101, status: 'activo'
      };
    }
    this.errors = {};
  }

  validate(): boolean {
    this.errors = {};
    if (!this.form.customerName.trim()) this.errors['customerName'] = 'El nombre es requerido';
    if (!this.form.customerNumber.trim()) this.errors['customerNumber'] = 'El documento es requerido';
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
