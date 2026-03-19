import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-unauthorized',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="grid min-h-[70dvh] place-items-center p-4">
      <article class="panel w-full max-w-md p-6">
        <h1 class="text-2xl font-semibold">Sin permisos</h1>
        <p class="mt-2 text-sm text-slate-600">No tenes permisos para acceder a esta ruta.</p>
        <a class="btn-primary mt-4" routerLink="/dashboard">Volver al dashboard</a>
      </article>
    </section>
  `
})
export class UnauthorizedComponent {}