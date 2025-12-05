import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, ElementRef, Inject, OnDestroy, PLATFORM_ID, ViewChild } from '@angular/core';
import { LngLat,Map, Marker } from 'mapbox-gl';

interface MarkerAndColor{
  color:string,
  marker:Marker
}

interface PlainMarker{
  color:string,
  lngLat:number[]

}

@Component({
  selector: 'app-markers-page',
  templateUrl: './markers-page.component.html',
  styleUrl: './markers-page.component.css'
})
export class MarkersPageComponent implements AfterViewInit, OnDestroy {
  @ViewChild('map') divmap?:ElementRef;

  // Valor de zoom sincronizado con el mapa y con el UI (ej. input range).
  public zoom:number=10
  // Instancia del mapa de Mapbox (se inicializa en ngAfterViewInit).
  public map?:Map;

  public currentLngLat:LngLat=new LngLat(-103.82209130709418, 20.365011589811587);

  public markers:MarkerAndColor[]=[];

  // Inyectamos el identificador de plataforma para evitar acceder al DOM en SSR.
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnDestroy(): void {
    this.map?.remove();
  }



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
      zoom: 13, // Zoom inicial
    });

    this.readFromLocalStorage()

    //const markerHtml=document.createElement('div');
    //markerHtml.innerHTML='Fernando Morales'


    //const marker=new Marker({
  //    color:'red',
  //    element:markerHtml
//    })
//     .setLngLat(this.currentLngLat)
//     .addTo(this.map);
  }

  createMarker(){
    if(!this.map) return
    const color = '#xxxxxx'.replace(/x/g, y=>(Math.random()*16|0).toString(16));
    const lngLat=this.map?.getCenter();
    this.addMarker(lngLat,color)
  }

  addMarker(lnLat:LngLat, color:string){
    if(!this.map)return;

    const marker=new Marker({
      color:color,
      draggable:true//Esta propieda te permite mover el marcador sobre el mapa
    })
    .setLngLat(lnLat)
    .addTo(this.map)

    this.markers.push({
      color,
      marker
    });
    this.saveToLocalStorage();
    marker.on('dragend',()=>this.saveToLocalStorage())
  }

  flyTo(marker:Marker){
    if(!this.map) return
    this.map.flyTo({
      zoom:14,
      center:marker.getLngLat()
    })
  }

  saveToLocalStorage(){
    const plainMarkers:PlainMarker[]=this.markers.map(({color,marker})=>{
      return{
        color,
        lngLat:marker.getLngLat().toArray()
      };
    });
    localStorage.setItem('plainMarkes', JSON.stringify(plainMarkers))
  }

  readFromLocalStorage(){
    const plainMarketsString=localStorage.getItem('plainMarkes') ?? '[]';
    const plainMarkers=JSON.parse(plainMarketsString) as PlainMarker[];

    plainMarkers.forEach(({color,lngLat})=>{
      const [lng, lat]=lngLat
      const coords= new LngLat(lng,lat)
      this.addMarker(coords, color)
    })
  }

  deleteMarker(index:number){
    this.markers[index].marker.remove()
    this.markers.splice(index,1)
    this.saveToLocalStorage()
  }

}
