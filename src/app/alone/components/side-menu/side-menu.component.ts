import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

interface MenuItem{
  name:string
  router:string,
}

@Component({
  selector: 'side-menu',
  standalone:true,
  imports:[CommonModule,RouterModule],
  templateUrl: './side-menu.component.html',
  styleUrl: './side-menu.component.css'
})
export class SideMenuAloneComponent {

  public menuItem:MenuItem[]=[
    {router:'/maps/properties', name:'Home'},
    {router:'/maps/fullscreen', name:'FullScreen'},
    {router:'/maps/markers', name:'Markers'},
    {router:'/maps/zoom-range', name:'ZoomRange'},
    {router:'/maps/alone' , name:'Alone Page'},
  ]

}
