import { Component, input } from '@angular/core';
import { User } from './contacts.component';
//import { UserComponent } from './contact.component';

@Component({
  selector: 'app-contact',
  template: `
    <a href="#" 
      class="list-group-item list-group-item-action">
       <h5> {{ user().email }}</h5>
    </a>
  `,
})
export class UserComponent {
  readonly user = input.required<User>();
}
