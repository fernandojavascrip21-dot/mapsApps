import { Component, ElementRef, ViewChild } from '@angular/core';
import { CounterAloneComponent } from '../../components/counter-alone/counter-alone.component';

@Component({
  selector: 'app-alone-pages',
  standalone: true,
  imports: [CounterAloneComponent],
  templateUrl: './alone-pages.component.html',
  styleUrl: './alone-pages.component.css'
})
export class AlonePagesComponent {

 msg: string = '';

  recibirMensaje(event: string) {
    this.msg = event;
    console.log(this.msg)
  }
}
