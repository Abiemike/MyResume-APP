import { Component, Inject, OnInit } from '@angular/core';
import { ResumeService } from './resume.service';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-resume',
    standalone: true, // Mark as standalone component
    imports: [CommonModule], // Import CommonModule here
    templateUrl: './resume.component.html',
    styleUrls: [],
})
export class ResumeComponent implements OnInit {
  resumeData: any;

  constructor(@Inject(ResumeService) private resumeService: ResumeService) {}

  ngOnInit() {
    this.resumeData = this.resumeService.getResumeData();
  }
}

