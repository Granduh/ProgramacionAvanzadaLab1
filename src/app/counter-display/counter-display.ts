import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-counter-display',
  imports: [],
  templateUrl: './counter-display.html',
  styleUrl: './counter-display.scss',
})
export class CounterDisplay {
  @Input() count: number = 0;
}
