import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Supplier } from '../model/supplier.model';

@Injectable({
  providedIn: 'root'
})
export class SupplierService {
  private apiUrl = 'http://localhost:8080/api/supplier';

  constructor(private http: HttpClient) { }

  listar(): Observable<Supplier[]> {
    return this.http.get<Supplier[]>(this.apiUrl);
  }

  listarPorId(id: number): Observable<Supplier> {
    return this.http.get<Supplier>(`${this.apiUrl}/${id}`);
  }

  listarPorEstado(status: string): Observable<Supplier[]> {
    return this.http.get<Supplier[]>(`${this.apiUrl}/estado/${status}`);
  }

  guardar(supplier: Supplier): Observable<Supplier> {
    return this.http.post<Supplier>(this.apiUrl, supplier);
  }

  actualizar(id: number, supplier: Supplier): Observable<Supplier> {
    return this.http.put<Supplier>(`${this.apiUrl}/${id}`, supplier);
  }

  eliminarLogico(id: number): Observable<Supplier> {
    return this.http.patch<Supplier>(`${this.apiUrl}/eliminar/${id}`, {});
  }

  restaurar(id: number): Observable<Supplier> {
    return this.http.patch<Supplier>(`${this.apiUrl}/restaurar/${id}`, {});
  }
}
