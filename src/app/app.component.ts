import { Component } from '@angular/core';
import { ResumeService } from './resume.service';
import type { ResumeData } from './resume.service';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  readonly resumeData: ResumeData;
  readonly navigation = [
    { label: 'About', target: 'about' },
    { label: 'Experience', target: 'experience' },
    { label: 'Projects', target: 'projects' },
    { label: 'Education', target: 'education' },
    { label: 'Skills', target: 'skills' },
    { label: 'Contact', target: 'contact' },
  ];
  menuOpen = false;

  constructor(private readonly resumeService: ResumeService) {
    this.resumeData = this.resumeService.getResumeData();
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  printResume(): void {
    window.print();
  }

  sendMessage(event: SubmitEvent): void {
    event.preventDefault();
    const form = event.currentTarget;
    if (!(form instanceof HTMLFormElement)) {
      return;
    }

    const formData = new FormData(form);
    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:${this.resumeData.contact.email}?subject=${subject}&body=${body}`;
  }
}
