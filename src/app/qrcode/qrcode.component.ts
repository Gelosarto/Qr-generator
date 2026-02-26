import { Component } from '@angular/core';
import { Input } from '../input/input.component';

@Component({
  selector: 'app-qrcode',
  imports: [Input],
  templateUrl: './qrcode.component.html',
  styleUrl: './qrcode.component.css',
})
export class Qrcode {}
