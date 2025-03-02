
import { Component } from '@angular/core';
import { NavbarComponent } from './navbar.component';
import { BannerComponent } from './banner.component';
import { UsersComponent } from './contacts.component';
import { ReferencesComponent } from './references.component';
import { ResumeComponent } from "./resume.component";

declare var skills: any
@Component({
  selector: 'app-root',
  template: `
    <app-navbar/>
    <app-banner/>
    <app-contacts/>
  <app-references>
    <app-resume>
      ` ,
    imports: [NavbarComponent,
    BannerComponent,
    UsersComponent,
    ReferencesComponent, ResumeComponent],
})
export class AppComponent {
  name = 'Angular';

 
contacts = [
  { name: 'HTML', level: '80%' },
  { name: 'CSS', level: '75%' },
  { name: 'JavaScript', level: '60%' }
];

}
// assignment one