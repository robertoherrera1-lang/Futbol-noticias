import { Component } from '@angular/core';
import { Location } from '@angular/common';
import * as Toast from 'nativescript-toast';
@Component({
  standalone: false, selector: 'app-subscribe', templateUrl: './subscribe.component.html' })
export class SubscribeComponent {
  email = '';
  get emailIsValid(): boolean {
    return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(this.email.trim());
  }
  constructor(private location: Location) {}
  submit(): void {
    if (!this.email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(this.email)) {
      Toast.makeText('Escribe un correo válido').show();
      return;
    }
    Toast.makeText('Suscripción de demostración registrada').show();
    this.email = '';
  }
  goBack(): void { this.location.back(); }
}
