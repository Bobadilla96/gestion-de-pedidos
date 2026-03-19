import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="space-y-4">
      <header>
        <h1 class="text-2xl font-semibold">Usuarios</h1>
        <p class="mt-1 text-sm text-slate-500">Vista administrativa del sistema.</p>
      </header>

      <article class="panel p-4">
        <h2 class="text-lg font-semibold">Modulo en construccion</h2>
        <p class="mt-2 text-sm text-slate-600">
          Aqui vas a gestionar roles, estados y permisos de usuarios internos.
        </p>
      </article>
    </section>
  `
})
export class UsersComponent {}