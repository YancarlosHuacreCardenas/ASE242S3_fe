import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { CustomerListComponent } from './components/customer-list/customer-list';
import { CustomerFormComponent } from './components/customer-form/customer-form';
import { SupplierListComponent } from './components/supplier-list/supplier-list';
import { SupplierFormComponent } from './components/supplier-form/supplier-form';
import { SidebarComponent } from './components/sidebar/sidebar';
import { ProductSaleListComponent } from './components/productsale-list/productsale-list';
import { ProductSaleFormComponent } from './components/productsale-form/productsale-form';

@NgModule({
  declarations: [App],
  imports: [
    BrowserModule,
    HttpClientModule,
    AppRoutingModule,
    SidebarComponent,
    CustomerListComponent,
    CustomerFormComponent,
    SupplierListComponent,
    SupplierFormComponent,
    ProductSaleListComponent,
    ProductSaleFormComponent,
  ],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
