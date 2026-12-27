import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { ToastService } from '../../services/toast.service';

@Component({
  standalone: false, selector: 'app-subscribe', templateUrl: './subscribe.component.html' })
export class SubscribeComponent {
  email = '';

  get emailIsValid(): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(this.email.trim());
  }

  constructor(
    private location: Location,
    private toast: ToastService
  ) {}

  submit(): void {
    if (!this.email || !this.emailIsValid) {
      this.toast.show('Escribe un correo válido');
      return;
    }

    this.toast.show('Suscripción de demostración registrada');
    this.email = '';
  }

  goBack(): void { this.location.back(); }
}
