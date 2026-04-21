import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.html'
})
export class ServicesComponent {
  // Dynamic Content Rendering 
  menuItems = [
    { name: 'Margherita Pizza', price: '₹299', icon: '🍕' },
    { name: 'Classic Veg Burger', price: '₹199', icon: '🍔' },
    { name: 'Pesto Pasta', price: '₹249', icon: '🍝' },
    { name: 'Refreshing Mojito', price: '₹149', icon: '🍹' }
  ];
}