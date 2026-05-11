import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CustomerListComponent } from './components/customer-list/customer-list';
import { SupplierListComponent } from './components/supplier-list/supplier-list';
import { ProductSaleListComponent } from './components/productsale-list/productsale-list';

const routes: Routes = [
  { path: '', redirectTo: 'clientes', pathMatch: 'full' },
  { path: 'clientes', component: CustomerListComponent },
  { path: 'proveedores', component: SupplierListComponent },
  { path: 'productos-venta', component: ProductSaleListComponent },
  // Otras rutas se pueden añadir aquí
  { path: '**', redirectTo: 'clientes' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

