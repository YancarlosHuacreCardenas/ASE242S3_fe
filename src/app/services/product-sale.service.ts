import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProductSale } from '../model/productsale.model';

@Injectable({
  providedIn: 'root'
})
export class ProductSaleService {
  private apiUrl = 'http://localhost:8080/api/product-sale';

  constructor(private http: HttpClient) { }

  listar(): Observable<ProductSale[]> {
    return this.http.get<ProductSale[]>(this.apiUrl);
  }

  listarActivos(): Observable<ProductSale[]> {
    return this.http.get<ProductSale[]>(`${this.apiUrl}/activos`);
  }

  listarInactivos(): Observable<ProductSale[]> {
    return this.http.get<ProductSale[]>(`${this.apiUrl}/inactivos`);
  }

  listarPorId(id: number): Observable<ProductSale> {
    return this.http.get<ProductSale>(`${this.apiUrl}/${id}`);
  }

  guardar(product: ProductSale): Observable<ProductSale> {
    return this.http.post<ProductSale>(this.apiUrl, product);
  }

  actualizar(id: number, product: ProductSale): Observable<ProductSale> {
    return this.http.put<ProductSale>(`${this.apiUrl}/${id}`, product);
  }

  eliminarLogico(id: number): Observable<ProductSale> {
    return this.http.patch<ProductSale>(`${this.apiUrl}/eliminar/${id}`, {});
  }

  restaurar(id: number): Observable<ProductSale> {
    return this.http.patch<ProductSale>(`${this.apiUrl}/restaurar/${id}`, {});
  }
}
