import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar.component';
import { Qrcode } from './qrcode/qrcode.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Qrcode],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  host: {
    'class': 'w-screen h-screen overflow-hidden'
  }
})
export class App {
  protected readonly title = signal('generator-QR');
}
