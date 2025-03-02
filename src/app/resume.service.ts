import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ResumeService {
  constructor() {}

  // Resume Data
  getResumeData() {
    return {
      name: 'John Doe',
      title: 'Full Stack Developer',
      summary: 'Experienced developer with expertise in Angular, .NET, and cloud technologies.',
      experience: [
        {
          company: 'TechCorp',
          role: 'Frontend Developer',
          duration: '2022 - Present',
        },
        {
          company: 'WebSolutions',
          role: 'Backend Developer',
          duration: '2020 - 2022',
        },
      ],
      education: [
        {
          institution: 'XYZ University',
          degree: 'B.Sc in Computer Science',
          year: '2018 - 2022',
        },
      ],
      skills: ['Angular', 'TypeScript', 'JavaScript', 'Bootstrap', 'Azure'],
      contact: {
        email: 'johndoe@example.com',
        phone: '+123 456 7890',
        linkedin: 'linkedin.com/in/johndoe',
      },
    };
  }
}
