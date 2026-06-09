import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly appName = 'OrderIt Front';
  protected readonly highlights = [
    'Browse menu items quickly',
    'Build an order in a few clicks',
    'Track your order from kitchen to door',
  ];
}
