import { Injectable } from '@angular/core';

export interface ResumeSkill {
  name: string;
  level: number;
  technologies: string[];
}

export interface ResumeSoftSkill {
  name: string;
  description: string;
}

export interface ResumeExperience {
  company: string;
  role: string;
  duration: string;
  location: string;
  highlights: string[];
  technologies: string[];
}

export interface ResumeEducation {
  institution: string;
  degree: string;
  year: string;
}

export interface ResumeProject {
  name: string;
  technologies: string;
  github: string;
  highlights: string[];
}

export interface ResumeData {
  name: string;
  title: string;
  location: string;
  phone: string;
  projects: ResumeProject[];
  certifications: string[];
  languages: string[];
  additionalExperience: string[];
  summary: string;
  currentYear: number;
  experience: ResumeExperience[];
  education: ResumeEducation[];
  skills: ResumeSkill[];
  softSkills: ResumeSoftSkill[];
  contact: {
    email: string;
    linkedin: string;
    github: string;
  };
  reference: {
    name: string;
    title: string;
    feedback: string;
  };
}

@Injectable({
  providedIn: 'root',
})
export class ResumeService {
  getResumeData(): ResumeData {
    return {
      name: 'Abebe Tegegne',
      title: 'Full-Stack .NET Developer | Data Engineering & Data Science | Generative AI',
      location: 'Toronto, ON',
      phone: '(437) 604-6690',
      summary:
        'Full-Stack .NET Developer and Data/AI practitioner with 8+ years of combined experience across software development, higher education, research coordination, academic leadership, and technical project delivery. Holds BSc and MSc degrees in Information Technology and completed Humber Polytechnic’s Full Stack .NET Cloud Developer program. Builds backend services and data-driven applications with C#, ASP.NET Core, Entity Framework Core, SQL Server, Angular, Python, and Power BI.',
      currentYear: new Date().getFullYear(),
      experience: [
        {
          company: 'Self-employed · Upwork & Independent Clients',
          role: 'Software Developer | Data Engineering & Automation',
          duration: 'Apr 2026 — Present',
          location: 'Toronto, Ontario, Canada · Remote',
          highlights: [
            'Designed and developed ETL pipelines using Python, Pandas, and SQL to extract, clean, transform, and load data into relational databases.',
            'Built automated workflows using Apache Airflow to schedule and orchestrate data-processing tasks.',
            'Used Azure Data Factory to develop and manage data integration pipelines.',
            'Developed API-based data ingestion solutions to retrieve, process, and store data.',
            'Created pipelines to import and transform CSV and Excel datasets into structured database tables.',
            'Developed web scraping workflows to collect publicly accessible data and prepare it for analysis.',
            'Performed data cleaning, validation, and transformation to improve data consistency and reliability.',
            'Collaborated remotely with clients through Upwork and independent contracts to deliver customized data solutions.',
          ],
          technologies: ['Python', 'Pandas', 'SQL', 'Airflow', 'Azure Data Factory', 'ETL', 'Web scraping'],
        },
        {
          company: 'University of Gondar',
          role: 'Software Developer & Lecturer',
          duration: 'Oct 2018 — Aug 2024',
          location: 'Gondar, Ethiopia',
          highlights: [
            'Developed and deployed a full-stack inventory management system using ASP.NET Core, SQL Server, and Angular, improving inventory-tracking efficiency by 35% and cutting manual reporting time by 50%.',
            'Designed RESTful APIs for a healthcare platform that automated patient-record processing, saving 60+ administrative hours per month and improving data accuracy by 25%.',
            'Refactored .NET backend components and optimized SQL queries, achieving 50% faster response times and 20% lower cloud infrastructure costs.',
            'Designed a city analytics platform using .NET, Power BI, and PostgreSQL for energy, water, and mobility insights.',
            'Delivered undergraduate and postgraduate instruction in C#, .NET Core, Python, and Java; supervised 80+ student projects across the SDLC.',
          ],
          technologies: ['C#', '.NET', 'Angular', 'SQL Server', 'Power BI', 'Teaching'],
        },
        {
          company: 'University of Gondar — College of Informatics',
          role: 'Vice Dean',
          duration: 'Sep 2022 — Jul 2024',
          location: 'Gondar, Ethiopia',
          highlights: [
            'Led development and implementation of a five-year strategic plan aligned with emerging technologies and national ICT priorities.',
            'Spearheaded curriculum reform incorporating cloud computing, AI, and DevOps.',
            'Organized faculty capacity-building workshops and facilitated institutional partnerships and grant-supported collaborations.',
          ],
          technologies: ['Leadership', 'Curriculum', 'Cloud', 'AI', 'Strategy'],
        },
        {
          company: 'University of Gondar — College of Informatics',
          role: 'Research and Publication Coordinator',
          duration: 'Sep 2019 — Sep 2022',
          location: 'Gondar, Ethiopia',
          highlights: [
            'Supported interdisciplinary research collaboration, strategic workshops, conferences, and academic writing.',
            'Contributed to grant development and academic networking.',
            'Supported early-career faculty with research and publication activities.',
          ],
          technologies: ['Research', 'Publishing', 'Grants', 'Collaboration'],
        },
        {
          company: 'University of Gondar',
          role: 'Chairperson, ICT Advisory Council',
          duration: 'Nov 2022 — Jun 2023',
          location: 'Gondar, Ethiopia',
          highlights: [
            'Led development of the university’s five-year ICT master plan for ERP, LMS, cloud migration, smart-campus, and digital-library initiatives.',
            'Coordinated governance meetings with academic, IT, and administrative leaders to align ICT investments with institutional priorities.',
          ],
          technologies: ['ICT Strategy', 'Governance', 'Cloud', 'ERP', 'LMS'],
        },
        {
          company: 'AgUnity',
          role: 'Project Officer',
          duration: 'Oct 2019 — Feb 2021',
          location: 'Sydney, Australia',
          highlights: [
            'Supported project governance, risk management, and technical service delivery.',
            'Managed staging and release-readiness activities, reducing pre-release bugs by 35%.',
          ],
          technologies: ['Project governance', 'Risk management', 'Staging'],
        },
        {
          company: 'Ethiopian Civil Aviation Authority',
          role: 'Aerodrome Air Traffic Controller',
          duration: 'Dec 2009 — Oct 2018',
          location: 'Ethiopia',
          highlights: [
            'Coordinated safe and efficient aerodrome traffic operations with pilots, ground teams, and maintenance personnel.',
            'Managed time-critical operational and emergency situations and contributed to safety audits and operational reporting.',
          ],
          technologies: ['Operations', 'Safety', 'Communication', 'Reporting'],
        },
      ],
      education: [
        {
          institution: 'North America Information Technology College · Toronto, Canada',
          degree: 'Data Science Diploma',
          year: 'In progress — Expected Jan 2027',
        },
        {
          institution: 'Humber Polytechnic · Toronto, Canada',
          degree: 'Full Stack .NET Cloud Developer',
          year: 'Completed Apr 2025',
        },
        {
          institution: 'University of Gondar · Gondar, Ethiopia',
          degree: 'Master of Science in Information Technology',
          year: 'Mar 2018',
        },
        {
          institution: 'University of Gondar · Gondar, Ethiopia',
          degree: 'Bachelor of Science in Information Technology',
          year: 'Jul 2015 · WES-authenticated four-year BSc',
        },
        {
          institution: 'KIN-MERI Leadership and Personal Development Academy · Virginia, USA',
          degree: 'Leadership and Personal Development Training',
          year: 'Nov 2022',
        },
      ],
      skills: [
        { name: 'Full-Stack Software Development', level: 90, technologies: ['C#', 'ASP.NET Core', 'Angular', 'TypeScript', 'JavaScript'] },
        { name: 'Data Engineering & ETL/ELT', level: 88, technologies: ['Python', 'Pandas', 'SQL', 'Apache Airflow', 'Azure Data Factory'] },
        { name: 'Cloud Computing & Architecture', level: 78, technologies: ['AWS', 'Microsoft Azure', 'AWS Lambda', 'Amazon S3', 'Azure Functions'] },
        { name: 'DevOps & CI/CD', level: 82, technologies: ['GitHub Actions', 'Azure DevOps', 'Jenkins', 'CI/CD Pipelines'] },
        { name: 'Containerization & Orchestration', level: 76, technologies: ['Docker', 'Kubernetes', 'Docker Compose'] },
        { name: 'Database Engineering & Optimization', level: 86, technologies: ['SQL Server', 'PostgreSQL', 'MySQL', 'Query Optimization'] },
        { name: 'Backend Engineering & API Development', level: 92, technologies: ['REST APIs', 'ASP.NET Core Web API', 'Authentication', 'JWT'] },
        { name: 'Big Data & Distributed Processing', level: 74, technologies: ['Apache Spark', 'PySpark', 'Databricks'] },
        { name: 'Infrastructure as Code & Automation', level: 80, technologies: ['Terraform', 'AWS CloudFormation', 'Bash', 'PowerShell'] },
        { name: 'Software Architecture & Quality Engineering', level: 84, technologies: ['Microservices', 'Clean Architecture', 'Unit Testing', 'Integration Testing'] },
      ],
      softSkills: [
        { name: 'Analytical Thinking', description: 'Analyzing complex data and identifying patterns.' },
        { name: 'Problem-Solving', description: 'Finding effective solutions to technical challenges.' },
        { name: 'Communication', description: 'Explaining technical concepts clearly to clients and teams.' },
        { name: 'Teamwork & Collaboration', description: 'Working effectively with developers and stakeholders.' },
        { name: 'Adaptability & Continuous Learning', description: 'Keeping up with evolving technologies.' },
        { name: 'Critical Thinking', description: 'Evaluating solutions and making informed decisions.' },
        { name: 'Time Management', description: 'Managing deadlines and multiple projects.' },
        { name: 'Leadership & Ownership', description: 'Taking responsibility for tasks and project outcomes.' },
        { name: 'Attention to Detail', description: 'Ensuring code quality, data accuracy, and reliability.' },
        { name: 'Client & Stakeholder Management', description: 'Understanding requirements and maintaining professional relationships.' },
      ],
      projects: [
        {
          name: 'SmartStock',
          technologies: 'C#, ASP.NET Core Web API, Entity Framework Core, SQL Server',
          github: 'https://github.com/Abiemike/SmartStock',
          highlights: [
            'Developing a layered inventory and warehouse management application with controllers, entities, DTOs, services, and EF Core migrations.',
            'Implemented stock receiving, balances, reservations, transfers, suppliers, categories, reporting, and audit logs.',
            'Added API-key authentication and secure configuration; considered duplicate-receipt prevention and transaction-aware updates.',
          ],
        },
        {
          name: 'Customer Analytics',
          technologies: 'Python, Pandas, SQL Server, Power BI',
          github: 'https://github.com/Abiemike/capstone-project',
          highlights: [
            'Built a modular pipeline to ingest, clean, enrich, and validate customer transaction data.',
            'Loaded curated data into SQL Server and developed Power BI reporting with year, quarter, month, country, and age-group slicers.',
            'Designed dashboards for customer distribution, revenue trends, and customer segments.',
          ],
        },
        {
          name: 'Pharmaceutical Supply-Chain Management',
          technologies: 'Python, FastAPI, SQLAlchemy, SQLite',
          github: 'https://github.com/Abiemike/Pharmaceutical-supply-operations',
          highlights: [
            'Building an API and browser dashboard for catalogs, batch-level inventory, quality release, quarantine, recall, FEFO reservations, transfers, expiry alerts, and a transaction ledger.',
            'Secured access with JWT authentication, Argon2 password hashing, and administrator/viewer roles.',
            'Added pytest test coverage for core workflows.',
          ],
        },
      ],
      certifications: [
        'Generative AI Essentials: From Fundamentals to Real-World Applications — IBM, Dec 2026',
        'Service Desk Ticket Classification with Deep Learning — DataCamp, Dec 2026',
        'Introduction to Generative AI in Healthcare — Coursera, Dec 2026',
        'Data Pipelines and Cloud Data Lakes: Spark, AWS, and Airflow — Coursera, Dec 2026',
        'Fundamentals of Machine Learning for Healthcare — Coursera, Dec 2026',
        'Data Science Foundations: Tools, Careers & Real-World Applications — Coursera',
        'Full Stack .NET Cloud Developer Certificate — Humber Polytechnic, Apr 2025',
        'Artificial Intelligence Fundamentals — Udacity, Nov 2024',
        'Data Analysis Fundamentals — Udacity, Nov 2024',
        'Fundamentals of Data Analysis — University of Gondar, Apr 2024',
      ],
      languages: ['English — Fluent', 'Amharic — Fluent'],
      additionalExperience: [
        'Seven years of university teaching, research, and academic service; taught C++, Java, PHP, and C#.',
        'Research leadership included coordinating publication activities, supervising undergraduate and graduate research, and contributing to institutional ICT planning.',
        'Research interests: applied AI, computer vision, data analytics, network security, and software systems.',
      ],
      contact: {
        email: 'abiehmike@gmail.com',
        linkedin: 'https://ca.linkedin.com/in/abebe-tegegne',
        github: 'https://github.com/Abiemike',
      },
      reference: {
        name: 'Andrei Tselichtchev',
        title: 'Director of Information Technology at ASL Consulting',
        feedback:
          'Abebe is a dedicated and enthusiastic learner who consistently showed commitment to growth in database design and SQL. He approached assignments with diligence, asked thoughtful questions, and applied theory effectively. His analytical mindset, technical aptitude, and genuine enthusiasm for improvement would make him a valuable addition to a full-stack development team.',
      },
    };
  }
}
