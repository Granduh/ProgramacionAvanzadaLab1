import { Component } from '@angular/core';
import { ProgressBar } from './progress-bar/progress-bar';
import { Countdown } from './countdown/countdown';
import { CounterButton } from './counter-button/counter-button';
import { CounterDisplay } from './counter-display/counter-display';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [ProgressBar, Countdown, CounterButton, CounterDisplay, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  counterProgress: number = 0;
  totalCountdown: number = 15;
  clickCounter: number = 0;

  updateProgress($event: number) {
    this.counterProgress = ((this.totalCountdown - $event) / this.totalCountdown) * 100;
  }

  countDownFinished() {
    console.log('---El conteo ha finalizado---');
  }

  handleButtonClick($event: number) {
    this.clickCounter = $event;
    console.log('Contador actualizado:', $event);
  }
}
