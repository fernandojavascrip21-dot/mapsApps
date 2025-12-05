import { Component } from '@angular/core';

interface MenuItem{
  name:string
  router:string,
}

@Component({
  selector: 'maps-side-menu',
  templateUrl: './side-menu.component.html',
  styleUrl: './side-menu.component.css'
})
export class SideMenuComponent {

  public menuItem:MenuItem[]=[
    {router:'/maps/properties', name:'Home'},
    {router:'/maps/fullscreen', name:'FullScreen'},
    {router:'/maps/markers', name:'Markers'},
    {router:'/maps/zoom-range', name:'ZoomRange'},
    {router:'/alone' , name:'Alone Page'}
  ]

}
