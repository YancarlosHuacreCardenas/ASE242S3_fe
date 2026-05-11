import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Customer } from '../model/customer.model';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  private apiUrl = 'http://localhost:8080/api/customer';

  constructor(private http: HttpClient) { }

  listar(): Observable<Customer[]> {
    return this.http.get<Customer[]>(this.apiUrl);
  }

  listarPorId(id: number): Observable<Customer> {
    return this.http.get<Customer>(`${this.apiUrl}/${id}`);
  }

  listarPorEstado(status: string): Observable<Customer[]> {
    return this.http.get<Customer[]>(`${this.apiUrl}/estado/${status}`);
  }

  guardar(customer: Customer): Observable<Customer> {
    return this.http.post<Customer>(this.apiUrl, customer);
  }

  actualizar(id: number, customer: Customer): Observable<Customer> {
    return this.http.put<Customer>(`${this.apiUrl}/${id}`, customer);
  }

  eliminarLogico(id: number): Observable<Customer> {
    return this.http.patch<Customer>(`${this.apiUrl}/eliminar/${id}`, {});
  }

  restaurar(id: number): Observable<Customer> {
    return this.http.patch<Customer>(`${this.apiUrl}/restaurar/${id}`, {});
  }
}
