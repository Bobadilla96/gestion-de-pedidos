import { Injectable, signal } from '@angular/core';

export type ToastTone = 'info' | 'success' | 'warning' | 'error';

export interface ToastMessage {
  id: number;
  message: string;
  tone: ToastTone;
}

@Injectable({ providedIn: 'root' })
export class UiFeedbackService {
  private nextId = 1;
  readonly toasts = signal<ToastMessage[]>([]);

  show(message: string, tone: ToastTone = 'info', duration = 3200): void {
    const id = this.nextId;
    this.nextId += 1;

    this.toasts.update((current) => [...current, { id, message, tone }]);

    if (duration > 0) {
      setTimeout(() => {
        this.dismiss(id);
      }, duration);
    }
  }

  dismiss(id: number): void {
    this.toasts.update((current) => current.filter((toast) => toast.id !== id));
  }
}