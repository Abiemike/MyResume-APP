import { Component, AfterViewInit } from '@angular/core';

declare var bootstrap: any;
@Component({
  selector: 'app-banner',
  templateUrl: './banner.component.html',
  template:  `<app-contacts> ,
     <app-references> ,<app-resume>`,
  styleUrls: ['./app.component.css'],
  imports:[]
})
export class BannerComponent {
 
  onSelect() {
    alert('clicked button');
  }
  
}

