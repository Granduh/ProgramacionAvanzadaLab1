import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';

@Component({
  selector: 'app-countdown',
  imports: [],
  templateUrl: './countdown.html',
  styleUrl: './countdown.scss',
})
export class Countdown implements OnInit, OnDestroy, OnChanges {
  @Input() init: number = 0;
  public counter: number = 0;
  private countDownRef: any = null;

  ngOnInit() {
    this.startCountdown();
  }

  ngOnDestroy(): void {
    this.cleanTimeoutRef();
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log('Valor de init cambio a:', changes['init'].currentValue);
    this.startCountdown();
  }

  @Output() onDecrease = new EventEmitter<number>();
  @Output() onComplete = new EventEmitter<void>();

  startCountdown() {
    if (this.init && this.init > 0) {
      this.cleanTimeoutRef();
      this.counter = this.init;
      this.doCountdown();
    }
  }

  doCountdown() {
    this.countDownRef = setTimeout(() => {
      this.counter--;
      this.processCountdown();
    }, 1000);
  }

  private cleanTimeoutRef() {
    if (this.countDownRef) {
      clearTimeout(this.countDownRef);
      this.countDownRef = null;
    }
  }

  processCountdown() {
    this.onDecrease.emit(this.counter);
    console.log('La cuenta va en:', this.counter);
    if (this.counter === 0) {
      console.log('----Conteo finalizado----');
      this.onComplete.emit();
    } else {
      this.doCountdown();
    }
  }
}
