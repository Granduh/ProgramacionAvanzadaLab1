import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-counter-button',
  imports: [],
  templateUrl: './counter-button.html',
  styleUrl: './counter-button.scss',
})
export class CounterButton {
  private clickCount: number = 0;

  @Output() counterClick = new EventEmitter<number>();

  handleClick() {
    this.clickCount++;
    this.counterClick.emit(this.clickCount);
  }
}
