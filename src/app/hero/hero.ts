import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.html'
})
export class HeroComponent {
  onReserve() {
    alert('Reservation Sent!'); // The accurate pop-up you requested
  }
}