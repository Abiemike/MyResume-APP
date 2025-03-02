import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: `./navbar.component.html`,
})
export class NavbarComponent {
  links = [
    { id: 1, text: 'About', url: '/about' },
    { id: 2, text: 'Education', url: '/education' },
    { id: 3, text: 'Skills', url: '/skill' },
    { id: 4, text: 'Experiance ', url: '/experiance' },
    { id: 5, text: 'Contact  ', url: '/Contact' },
  ];
}
