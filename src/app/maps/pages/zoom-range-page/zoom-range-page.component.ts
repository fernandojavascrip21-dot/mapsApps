import { AfterViewInit, Component, ElementRef, Inject, OnDestroy, PLATFORM_ID, ViewChild } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
// Tipo `Map` de Mapbox GL JS.
import { LngLat, Map } from 'mapbox-gl';

@Component({
  selector: 'app-zoom-range-page',
  templateUrl: './zoom-range-page.component.html',
  // Nota: en la mayoría de versiones de Angular la propiedad suele ser `styleUrls` (arreglo).
  // Si tu compilador advierte algo, cámbiala a `styleUrls: ['./zoom-range-page.component.css']`.
  styleUrl: './zoom-range-page.component.css'
})
export class ZoomRangePageComponent implements AfterViewInit, OnDestroy  {
  // Referencia al elemento del DOM donde se montará el mapa (usa #map en el template).
  @ViewChild('map') divmap?:ElementRef;

  // Valor de zoom sincronizado con el mapa y con el UI (ej. input range).
  public zoom:number=10
  // Instancia del mapa de Mapbox (se inicializa en ngAfterViewInit).
  public map?:Map;

  public currentLngLat:LngLat=new LngLat(-103.82209130709418, 20.365011589811587)

  // Inyectamos el identificador de plataforma para evitar acceder al DOM en SSR.
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}



  // Hook que se ejecuta cuando la vista ya está lista; aquí es seguro acceder al DOM.
  ngAfterViewInit(): void {
    // Si no estamos en navegador (p. ej., SSR), salimos temprano.
    if(!isPlatformBrowser(this.platformId)) return;

    // Validación: necesitamos el contenedor para crear el mapa.
    if(!this.divmap) throw 'El elemento HTML no fue encontrado';

    // Creación del mapa de Mapbox con configuración inicial.
    // Asegúrate de tener definido el accessToken global antes (p. ej., mapboxgl.accessToken = 'TU_TOKEN').
    this.map = new Map({
      container: this.divmap.nativeElement, // ID/elemento contenedor del mapa
      style: 'mapbox://styles/mapbox/streets-v12', // Estilo base del mapa
      center: this.currentLngLat, // Posición inicial [longitud, latitud]
      zoom: this.zoom, // Zoom inicial
    });

    // Registramos listeners para mantener sincronía del zoom y límites.
    this.mapListeners();
  }

  ngOnDestroy(): void {
    this.map?.remove();
  }


  // Registra manejadores de eventos del mapa.
  mapListeners(){
    if(!this.map) throw 'Mapa  no inicializado';

    // Evento continuo durante el cambio de zoom: actualiza la propiedad `zoom` con el valor actual del mapa.
    // El operador `!` indica al compilador que `this.map` no es null en este punto.
    this.map.on('zoom',(ev)=>{
      this.zoom=this.map!.getZoom();
    });

    // Al terminar el zoom, si supera 18, lo forzamos a 18 (límite superior deseado).
    this.map.on('zoomend',(ev)=>{
      if(this.map!.getZoom()< 18) return;
      this.map?.zoomTo(18); // `?.` evita error si `map` fuera undefined por alguna razón.
    });

    this.map.on("move",()=>{
      this.currentLngLat=this.map!.getCenter();
      //console.log(this.currentLngLat)
    })
  }

  // Acerca un nivel de zoom (útil para botón "+").
  zoomIn(){
    this.map?.zoomIn();
  }

  // Aleja un nivel de zoom (útil para botón "-").
  zoomOut(){
    this.map?.zoomOut();
  }

  // Cambia el zoom desde un control del template (p. ej., input range).
  zoomChanged(value:string){
    this.zoom=Number(value);     // Convertimos el valor recibido (string) a número.
    this.map!.zoomTo(this.zoom)  // Aplicamos el zoom en el mapa (asumimos `map` inicializado).
  }

}
