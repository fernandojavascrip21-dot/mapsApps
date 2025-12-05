import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'counter-alone',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './counter-alone.component.html',
  styleUrl: './counter-alone.component.css'
})
export class CounterAloneComponent {

  @Input()//*Resibe un Valor del componente padre
  public counter:number=10;

  //* Le emite un Valor al componente padre
  @Output()ValorCounter:EventEmitter<string>= new EventEmitter

  emitirValore(){
    this.ValorCounter.emit(`${this.counter}`)
  }
}
