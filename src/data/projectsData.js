export const projectsData = [
  {
    id: 'full-stack',
    title: 'Full-Stack Projects',
    description:
      'End-to-end products where frontend quality, backend architecture, and real-world delivery all matter.',
    projects: [
      {
        label: 'Flagship Project',
        title: 'Tydy',
        description:
          'QR-based task management and supervision platform built for real operational workflows, with multi-tenant architecture, role-based access, reporting, and audit logs.',
        stack: ['React', 'JavaScript', 'Python', 'FastAPI'],
        highlights: [
          'QR-based operational workflows',
          'Multi-role dashboards',
          'Reporting and audit logs',
          'MVP tested with real companies',
        ],
        links: [
          {
            label: 'Frontend Repo',
            href: 'https://github.com/Lmateosl/tydy-frontend',
          },
          {
            label: 'Backend Repo',
            href: 'https://github.com/Lmateosl/tydy-backend',
          },
          {
            label: 'Live Site',
            href: 'https://tydy.pro/',
          },
        ],
        note: 'Demo access available upon request.',
      },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Projects',
    description:
      'Frontend-first products focused on usability, polish, performance, and production-readiness.',
    projects: [
      {
        title: 'SierraEc',
        description:
          'Production travel booking platform with Firebase-powered authentication and data management, plus payment integration.',
        stack: ['React', 'Firebase', 'JavaScript', 'PayPhone API'],
        links: [
          {
            label: 'GitHub',
            href: 'https://github.com/Lmateosl/sierraApp',
          },
          {
            label: 'Live Site',
            href: 'https://sierraec.com/',
          },
        ],
      },
    ],
  },
  {
    id: 'ai',
    title: 'AI Projects',
    description:
      'Machine learning and AI projects that show experimentation grounded in practical implementation.',
    projects: [
      {
        title: 'Student Success Prediction',
        description:
          'Predictive modeling project focused on student outcome analysis using machine learning workflows and evaluation pipelines.',
        stack: ['Python', 'ML', 'scikit-learn', 'PyTorch'],
        links: [
          {
            label: 'GitHub',
            href: 'https://github.com/Lmateosl/student-success-prediction',
          },
        ],
      },
      {
        title: 'Guardian - Fraud Detection',
        description:
          'Tri-modal fraud detection work exploring AI-assisted classification and anomaly analysis across multiple signal types.',
        stack: ['Python', 'NLP', 'AI'],
        links: [
          {
            label: 'GitHub',
            href: 'https://github.com/SenchaBka/Guardian---Tri-Modal_Fraud_Detection',
          },
        ],
      },
      {
        title: 'Amazon Sentiment Analysis',
        description:
          'Sentiment analysis project built around industrial review data with NLP preprocessing and machine learning techniques.',
        stack: ['Python', 'NLP', 'ML'],
        links: [
          {
            label: 'GitHub',
            href: 'https://github.com/Benir876/amazon-industrial-sentiment-analysis',
          },
        ],
      },
    ],
  },
]
