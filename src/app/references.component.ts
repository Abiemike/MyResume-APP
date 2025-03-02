import { Component } from '@angular/core';

@Component({
  selector: 'app-references',
  templateUrl: './references.component.html',
  styleUrls: []
})
export class ReferencesComponent {
  reference = {
    image: "./assets/foot.jpg", // Make sure to place the image in the assets folder
    name: 'Andrei Tselichtchev  ',
    title: 'Director of Information Technology at ASL Consulting',
    feedback: "I am delighted to recommend Abebe, an exceptionally dedicated and enthusiastic student from my Database Design and Data Querying with SQL Server course. Throughout the course, Abebe consistently demonstrated a strong commitment to learning and personal growth. He actively engaged in class discussions, frequently asking insightful questions to deepen his understanding of complex topics.Abebe approached every assignment with diligence, submitting them promptly and showcasing his ability to effectively apply theoretical concepts to practical scenarios. His proactive attitude, combined with a genuine passion for improvement, sets him apart as a highly motivated and capable individual.I am confident that Abebes analytical mindset, technical aptitude, and enthusiasm for growth make him an outstanding candidate for a role as a full-stack developer. He would be a valuable asset to any team fortunate enough to have him."
  };



}