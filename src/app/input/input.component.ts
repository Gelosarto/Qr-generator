import { Component } from '@angular/core';
import { QRCodeComponent } from 'angularx-qrcode';

@Component({
  selector: 'app-input',
  imports: [QRCodeComponent],
  templateUrl: './input.component.html',
  styleUrl: './input.component.css',
})
export class Input {
  qrData: string = '';
  generateQR(value: string) {
    this.qrData = value;
  }
}
