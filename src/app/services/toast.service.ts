import { Injectable } from '@angular/core';
import { Application, isAndroid } from '@nativescript/core';

declare const android: any;

@Injectable({ providedIn: 'root' })
export class ToastService {
  show(message: string): void {
    if (isAndroid && Application.android?.context) {
      android.widget.Toast.makeText(
        Application.android.context,
        message,
        android.widget.Toast.LENGTH_SHORT
      ).show();
      return;
    }

    console.log(message);
  }
}
