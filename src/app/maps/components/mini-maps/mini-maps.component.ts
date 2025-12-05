import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, ElementRef, Inject, Input, PLATFORM_ID, ViewChild } from '@angular/core';
import { LngLat, LngLatLike, Map, Marker } from 'mapbox-gl';

@Component({
  selector: 'app-mini-maps',
  templateUrl: './mini-maps.component.html',
  styleUrl: './mini-maps.component.css'
})
export class MiniMapsComponent implements AfterViewInit {
  public zoom:number=14

constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

 @ViewChild('map') divMap?:ElementRef;
 @Input()lngLat!:[number,number];

  ngAfterViewInit(): void {
   if(!isPlatformBrowser(this.platformId)) return;
   console.log(this.lngLat)

    if(!this.divMap)throw 'LngLat can not be null'
    //mapa
    const map = new Map({
    container: this.divMap.nativeElement, // container ID
    style: 'mapbox://styles/mapbox/streets-v12', // style URL
    center: this.lngLat as LngLatLike, // starting position [lng, lat]
    zoom: this.zoom, // starting zoom
    interactive:false //Evita que puedas mover o hacer zoom en el mapa
  });

    //marker
    new Marker().setLngLat(this.lngLat).addTo(map)
  }

}
