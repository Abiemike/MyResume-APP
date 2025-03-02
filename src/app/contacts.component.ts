import { Component } from '@angular/core';
import { UserComponent } from './contact.component';

export interface User {
  id: number;
  first_name: string;
  last_name: string;
  avatar: string;
  email: string;
}

@Component({
  selector: 'app-contacts',
  imports: [UserComponent],
  template: `
  <div class="email-time ">
   @for(user of users; track user.id) {
    <app-contact [user]="user"/>
   }
  
</div>
  `,
})
export class UsersComponent {
  users = [
    {
      id: 1,
      email: 'abiehmike@gmail.com',
      first_name: 'Abebe',
      last_name: 'Tegegne',
      avatar: '',
    },
    
    
  ];
}

