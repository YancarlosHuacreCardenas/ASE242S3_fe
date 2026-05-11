import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterLinkActive } from '@angular/router';

interface NavItem {
  label: string;
  route: string;
  badge?: number;
  icon: string;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css'],
})
export class SidebarComponent {
  collapsed = false;

  sections: NavSection[] = [
    {
      title: 'Principal',
      items: [
        { label: 'Dashboard', route: '/dashboard', icon: 'dashboard' },
      ],
    },
    {
      title: 'Operaciones',
      items: [
        { label: 'Pedidos',     route: '/pedidos',     icon: 'pedidos',     badge: 5 },
        { label: 'Clientes',    route: '/clientes',    icon: 'clientes' },
        { label: 'Proveedores', route: '/proveedores', icon: 'proveedores' },
        { label: 'Ventas',      route: '/ventas',      icon: 'ventas' },
      ],
    },
    {
      title: 'Inventario',
      items: [
        { label: 'Productos', route: '/productos-venta', icon: 'productos' },
        { label: 'Insumos',   route: '/insumos',   icon: 'insumos' },
        { label: 'Compras',   route: '/compras',   icon: 'compras' },
      ],
    },
    {
      title: 'Administración',
      items: [
        { label: 'Empleados',     route: '/empleados',     icon: 'empleados' },
        { label: 'Reportes',      route: '/reportes',      icon: 'reportes' },
        { label: 'Configuración', route: '/configuracion', icon: 'configuracion' },
      ],
    },
  ];

  toggleCollapse(): void {
    this.collapsed = !this.collapsed;
  }
}