const stories = './Resources/Images/Stories/'

export const personalInfo = {
  name: 'Sachin Shrestha',
  address: 'Green Bay, WI, USA',
  linkedin: 'linkedin.com/in/sachin-stha/',
  github: 'github.com/shrestha-sachin',
  facebook: 'facebook.com/sachin.stha.26',
  instagram: 'instagram.com/sachin_shrestha__',
  youtube: '@sachin-stha',
}

export const education = [
  {
    institution: 'University of Wisconsin–Green Bay',
    degree: 'B.S. Computer Science, AI Emphasis',
    period: '2024 – May 2027 (expected)',
    detail: 'Dean’s List, High Honors · 3.83 GPA',
    link: 'https://www.uwgb.edu/',
  },
  {
    institution: 'The College of Idaho',
    degree: 'Undergraduate coursework in Computer Science',
    period: '2023 – 2024',
    detail: 'Dean’s List, High Honors · 4.0 GPA',
    link: 'https://www.collegeofidaho.edu/',
  },
  {
    institution: 'St. Xavier’s College, Maitighar',
    degree: 'High school · Computer Science',
    period: '2020 – 2022',
    detail: 'Kathmandu, Nepal · 3.75 GPA',
    link: 'https://www.sxc.edu.np/',
  },
  {
    institution: 'Shree Shanti Varsha Boarding School',
    degree: 'Secondary education',
    period: '2014 – 2020',
    detail: 'Damauli, Nepal · 4.0 GPA',
  },
]

export const skills = {
  'Languages': ['Python', 'SQL', 'R', 'Java', 'JavaScript'],
  'AI/ML': ['Scikit-Learn', 'Pandas', 'XGBoost', 'CatBoost', 'K-Means', 'CTAB-GAN+', 'SHAP', 'Azure OpenAI', 'Grok API'],
  'Tools & Platforms': ['GCP', 'BigQuery', 'PostgreSQL', 'Flask', 'React', 'Git', 'GitHub', 'Docker', 'Jira', 'RESTful APIs', 'Agile/Scrum'],
}

export const hackGB = 'Led the organization of HackGB, UW–Green Bay’s first collegiate hackathon, coordinating AI and software workshops, industry mentors, and technical resources to help students build and showcase real-world projects.'

export const togress = {
  id: 'togress',
  role: 'Co-founder',
  company: 'Togress',
  location: 'Green Bay, WI',
  period: 'Present',
  summary:
    'Co-founded Togress with Sumit, who leads the project. The platform helps student organizations assign responsibilities, track deadlines, and transfer ongoing projects to incoming officers.',
  recognition: 'Sumit and I earned 2nd place at WiSys Innovation On-Ramp.',
  website: 'https://togress.com/',
}

export const experience = [
  togress,
  {
    id: 'fti',
    role: 'Data Engineering Intern',
    company: 'Faith Technologies Incorporated',
    location: 'Appleton, WI',
    period: 'Jun – Aug 2026',
    details: [
      'Developed and tuned K-Means clustering models using Python, Pandas, and Scikit-Learn to group operational builds for parametric estimation, helping standardize similar workflows and support pricing, labor, and capacity-planning decisions.',
      'Migrated an AI SafetyBot from Jupyter Notebook to a full-stack React/Flask application, developing backend APIs, integrating BigQuery through GCP, and generating interactive Plotly visualizations to make AI-driven safety insights more accessible and maintainable.',
      'Engineered BigQuery Bronze-to-Silver transformations and a 3-step validation framework for duplicate keys, data loss, and orphaned records, improving the quality and reliability of data used for analytics and machine learning workflows.',
    ],
    tags: ['BigQuery', 'SQL', 'Python', 'pandas', 'scikit-learn', 'Google Cloud', 'React', 'Flask', 'Plotly'],
    post: 'https://www.linkedin.com/posts/sachin-stha_dataengineering-internship-fti-activity-7494535819559337984-UOZ-',
  },
  {
    id: 'ak-internship',
    role: 'IT Intern',
    company: 'Alive & Kickin’ Pizza Crust',
    location: 'Green Bay, WI',
    period: 'Jan – Aug 2025',
    details: [
      'Developed Python automation scripts and AI agents for IT Help Desk workflows, implementing email parsing, automated ticket logging, and intelligent response generation to reduce manual workload by 40% and accelerate employee support.',
      'Redesigned vendor-facing applications using React, Python/Flask, and Plotly, integrating real-time inventory data to improve supply chain visibility by 25% and support faster data-driven operational decisions.',
      'Troubleshot and maintained applications and IT systems across multiple locations, improving system reliability and supporting uninterrupted business operations.',
    ],
    tags: ['Python', 'React', 'Flask', 'Plotly', 'Automation'],
  },
  {
    id: 'idaho-it',
    role: 'IT Assistant',
    company: 'The College of Idaho',
    location: 'Caldwell, ID',
    period: 'Jan – May 2024',
    details: [
      'Provided technical support for students and faculty, including account recovery and two-factor authentication.',
      'Collaborated with the IT security team on endpoint protection and email filtering for more than 500 users.',
    ],
    tags: ['Technical support', 'Email security', 'MFA'],
  },
]

const gh = 'https://github.com/shrestha-sachin/'
const images = './Resources/Images/Projects/'
const preview = (file) => './Resources/Images/Previews/' + file + '.webp'
export const fedHemo = {
  id: 'fedhemo',
  title:
    'FedHemo: A Federated CTAB-GAN+ Framework for Privacy-Preserving Non-Invasive Hemoglobin Prediction using Smartphone-based PPG Signals',
  authors: [
    'Nafi Us Sabbir Sabith',
    'Nathaniel Parise',
    'Sachin Shrestha',
    'Tasnia Zaman',
    'Iysa Iqbal',
    'Anushka Kolli',
    'Masud Rabbani',
    'Sheikh Iqbal Ahamed',
  ],
  conference: 'IEEE ICHI 2026',
  year: '2026',
  venue: '2026 IEEE 14th International Conference on Healthcare Informatics (ICHI)',
  pages: '1539–1547',
  doi: '10.1109/ICHI69079.2026.00248',
  url: 'https://ieeexplore.ieee.org/document/11635057',
  summary:
    'Architected a privacy-preserving synthetic data pipeline using a federated CTAB-GAN+ framework to generate high-fidelity, demographically balanced clinical data, reducing distributional divergence by 55% without exposing raw patient records. Benchmarked XGBoost and CatBoost models for hemoglobin prediction and developed SHAP-based analytics to interpret feature importance, evaluate model behavior, and analyze fairness across demographic groups.',
}

export const publications = [fedHemo]

export const poster = {
  reportTitle: 'Reducing False Pothole Reports from Smartphone and Dashcam Video via Visual Verification',
  title: 'Enhancing Pothole Detection Accuracy Using Road Video Analysis',
  authors: ['Sachin Shrestha', 'Iftekhar Anam', 'Nafi Us Sabbir Sabith'],
  pdf: './Resources/Research/Pothole-Detection-Poster.pdf',
  preview: preview('pothole-poster'),
  report: './Resources/Research/Capstone_Final_Report.pdf',
}

export const forecastingReport = './Resources/Research/Smart_Home_Forecasting_Progress_Report.pdf'

const devpost = slug => ['View on Devpost', 'https://devpost.com/software/' + slug]

const visitAnvaya = ['Visit Anvaya', 'https://anvayanepal.com/']

export const software = [
  {
    title: 'Pothole verification',
    category: 'Computer vision',
    image: stories + 'road-study.jpg',
    style: 'road',
    alt: 'Four road frames with pothole detections from my research poster',
    summary: 'Reducing false pothole reports through visual verification of road video.',
    description:
      'For my capstone, I built a system that tracks potential potholes in smartphone and dashcam video and checks each detection with a second model. Across 113 held-out road images, a Vision Transformer filtered out 10.2% of YOLO11n’s false positives and retained 96.43% of its correct detections. The system still missed many potholes.',
    tags: ['YOLO', 'BoT-SORT', 'MobileNetV3', 'Python'],
    repo: gh + 'pothole-verification',
    report: poster.report,
    more: ['View poster (PDF)', poster.pdf],
  },
  {
    title: 'XChange',
    event: 'HackPrinceton',
    category: 'Fintech · Fall 2025 · 2nd in X API track',
    style: 'exchange',
    summary: 'Paper trading with live sentiment analysis from X.',
    description:
      'At HackPrinceton, Sujal Shah, Binayak Jha and I built XChange in 36 hours. We used Grok to analyze market discussions on X and streamed sentiment updates to a React dashboard over WebSockets. Users could test trades against those signals and track a simulated portfolio. XChange placed second in the Most Impactful Use of the X API category.',
    tags: ['React', 'WebSockets', 'Grok', 'X API'],
    repo: gh + 'Xchange',
    more: devpost('xchange-34cvdw'),
  },
  {
    title: 'CampusCoin',
    event: 'HackIllinois',
    category: 'Student finance · 2026',
    image: stories + 'campuscoin.webp',
    style: 'campus',
    alt: 'CampusCoin student budgeting app sign-up screen',
    summary: 'A 180-day cash flow forecast that accounts for changes in student work hours.',
    description:
      'Carlos Guzmán Ramírez and I built CampusCoin to help students anticipate shortfalls during exam weeks. The app extracts key dates from a syllabus or Canvas schedule, estimates how reduced work hours could affect income, and recalculates the next 180 days of cash flow.',
    tags: ['React', 'FastAPI', 'Gemini', 'Modal'],
    repo: gh + 'campusCoin',
    more: devpost('campuscoin'),
  },
  {
    title: 'PulseForge',
    event: 'NexHacks',
    category: 'Prediction markets · CMU · 2026',
    image: stories + 'pulseforge.webp',
    style: 'forge',
    alt: 'PulseForge prediction market research dashboard loading screen',
    summary: 'A tool for finding inconsistent prices across related Polymarket contracts.',
    description:
      'At NexHacks at Carnegie Mellon University, I worked with Himal Subedi, Debit Bhattarai and Sumit Karki on PulseForge. The dashboard compares live Polymarket prices, flags cases where mutually exclusive outcomes fail to add up to 100%, and lets users explore potential payouts.',
    tags: ['TypeScript', 'React', 'Gemini', 'Polymarket'],
    repo: 'https://github.com/sumitkarki07/Nexhack2026',
    more: devpost('biosignal-mdq5xn'),
  },
  {
    title: 'Connect Well Nepal',
    category: 'Mobile · Web',
    image: stories + 'connect-well.png',
    style: 'nepal',
    alt: 'Connect Well Nepal logo',
    summary: 'A cross-platform prototype for physician search and appointment scheduling in Nepal.',
    description:
      'Developed reusable Flutter components for authentication, patient profiles, and appointment scheduling across Android and web applications.',
    tags: ['Flutter', 'Dart', 'Firebase', 'Material Design'],
    repo: 'https://github.com/Connect-Well-Nepal/connect-well-nepal',
    more: ['Visit website', 'https://www.connectwellnepal.org/'],
  },
  {
    title: 'Anvaya',
    category: 'Web app · Project co-mentor',
    image: stories + 'anvaya.png',
    style: 'anvaya',
    alt: 'Anvaya logo',
    summary: 'A Progressive Web Application connecting Nepalese farmers directly with retailers.',
    description:
      'Guided backend architecture using Node.js and PostgreSQL with IndexedDB offline synchronization and secure eSewa payment integration, helping students translate technical concepts into a functional marketplace prototype.',
    tags: ['Node.js', 'PostgreSQL', 'IndexedDB', 'eSewa'],
    more: visitAnvaya,
  },
  {
    title: 'FedHemo',
    more: ['Read the paper', fedHemo.url],
    category: 'Machine learning',
    style: 'pulse',
    summary: 'Privacy-Preserving Hemoglobin Prediction',
    description: fedHemo.summary,
    tags: ['Python', 'CTAB-GAN+', 'XGBoost', 'CatBoost', 'SHAP'],
  },
  {
    title: 'PLC monitoring',
    category: 'Industrial software',
    style: 'tanks',
    summary: 'Real-time inventory monitoring across production lines.',
    description:
      'Developed a Flask dashboard to monitor flour and oil levels across production lines. Implemented concurrent data collection from ControlLogix and SLC500 controllers to support real-time monitoring and historical comparisons.',
    tags: ['Python', 'Flask', 'JavaScript', 'pylogix', 'pycomm3'],
    repo: gh + 'plc',
  },
  {
    title: 'SecAPI',
    category: 'Developer tools',
    style: 'terminal',
    summary: 'AI-Powered Secret Management CLI',
    description:
      'Built a secure Python CLI using AES encryption and a custom local vault to manage API credentials while preventing sensitive keys from being exposed in source code or automated workflows. Integrated an Azure OpenAI-powered agent to enable natural-language querying and management of encrypted credentials through the secure vault.',
    tags: ['Python', 'AES', 'Azure OpenAI'],
    repo: gh + 'SecAPI',
    more: ['Video demo', 'https://www.youtube.com/watch?v=2Up_qoX97FA'],
  },
  {
    title: 'Tiny Autograd',
    category: 'Deep learning',
    style: 'autograd',
    summary: 'A Python implementation of reverse-mode automatic differentiation.',
    description:
      'Implemented an automatic differentiation engine in Python that records operations in a computational graph and applies the chain rule in reverse order to compute gradients.',
    tags: ['Python', 'Backpropagation', 'Calculus'],
  },
  {
    title: 'Weather App',
    category: 'Web · Weather data',
    style: 'weather',
    summary: 'Local forecasts and historical weather patterns for outdoor events.',
    description:
      'Sumit Karki and I built an interactive map that pairs seven-day forecasts with historical weather probabilities. Users can search by location and export the results as CSV or JSON.',
    tags: ['React', 'Python', 'Meteomatics'],
    repo: 'https://github.com/sumitkarki07/weather-alert-system',
    more: devpost('weather-alert-system'),
  },
  {
    title: 'Painter',
    category: 'Desktop · Graphics',
    style: 'paint',
    summary: 'A JavaFX drawing application with adjustable brushes and a color picker.',
    description:
      'I built Painter in JavaFX to draw freehand strokes as the mouse moves. Artists can switch between four preset brush sizes or adjust the width with a slider and choose custom colors.',
    tags: ['Java', 'JavaFX'],
    repo: gh + 'Painter',
    more: devpost('painter-rm7byn'),
  },
  {
    title: 'Official website',
    event: 'HackGB 2026',
    category: 'Web developer · Lead organizer',
    style: 'hackgb',
    summary: 'The official website for UW–Green Bay’s first collegiate hackathon.',
    description: 'I built the HackGB 2026 website and led the organizing team for UW–Green Bay’s first 24-hour collegiate hackathon. More than 100 students, mentors, organizers and guests attended.',
    tags: ['Web development', 'Event organization'],
    more: ['Visit HackGB', 'https://hackgb.com/'],
  },
  {
    title: 'PRAVAH',
    event: 'CIQ Local AI Hackathon',
    category: 'Geospatial AI · 2026',
    style: 'pravah',
    summary: 'Satellite mapping of flood exposure in Nepal.',
    description: 'Our team built a prototype that maps surface water from satellite imagery and highlights nearby infrastructure that could be exposed to flooding. We compared U-Net training on one and two GB10 GPUs and displayed the results on an interactive map.',
    tags: ['U-Net', 'Fuzzball', 'Satellite imagery'],
    more: ['View project at CIQ', 'https://ciq.com/events/hackathon/pravah'],
  },
]

export const graphics = [
  ['NSA logo', 'Brand identity', 'project-1.png'],
  ['Dashain celebration', 'Event poster', 'project-2.png'],
  ['Admissions campaign', 'School poster', 'poster-3.png'],
  ['Dashain 2023', 'Festival poster', 'project-4.png'],
  ['Certificate of appreciation', 'Print design', 'certificate-1.png'],
].map(([title, category, file]) => ({
  title,
  category,
  image: images + 'Graphics/' + file,
  preview: preview(file === 'project-4.png' ? 'project-4-cover' : file.split('.')[0]),
}))

export const sketches = [
  'Portrait in light and shadow',
  'In bloom',
  'Portrait in a topi',
  'Neymar Jr.',
  'Lionel Messi',
].map((title, i) => ({
  title,
  category: 'Pencil drawing',
  preview: preview('art-' + (i + 1)),
  image: images + 'Arts/art-' + (i + 1) + (i < 3 ? '.jpg' : '.png'),
}))

export const videos = [
  {
    title: 'Language translator',
    category: 'Project demo · 2023',
    id: 'Ezjd3myC9ZA',
    summary: 'Demonstration of a Python application for language detection, text translation, and translation history.',
    repo: gh + 'Language-Translator',
  },
  {
    title: 'Climate change',
    category: 'Short film · 2023',
    id: '59qX-nbr_sg',
    summary: 'A short film on the impact of climate change on Nepal’s environment and communities.',
  },
  {
    title: 'I-FIT Challenge',
    category: 'Pitch · 2022',
    id: 'Ho4NSggbu6E',
    summary:
      'A proposal for a children’s bank in Nepal, presented at Iowa State University’s I-FIT Challenge.',
  },
]

export const coverage = [
  [
    'The Business News',
    'Organizing UW–Green Bay’s first collegiate hackathon',
    'https://thebusinessnews.com/northeast/first-annual-hackgb-hackathon-held-at-uwgb-it-was-a-success/',
    'Read interview',
  ],
  [
    'Startup Wisconsin',
    'HackGB 2026 highlights and award-winning projects',
    'https://www.startupwi.org/blog/hackgb-2026-recap',
    'Read recap',
  ],
]

export const leadership = [
  {
    role: 'Founder & President',
    id: 'gdg',
    organization: 'Google Developer Groups on Campus',
    photo: {
      file: 'google-io',
      caption: 'Google I/O · Mountain View',
      alt: 'The white canopy of Shoreline Amphitheatre at Google I/O',
    },
    links: [
      ['gdg.uwgb.edu', 'https://gdg.uwgb.edu/'],
      ['GDG on LinkedIn', 'https://www.linkedin.com/company/gdg-uwgb/'],
      ['My Google I/O post', 'https://www.linkedin.com/feed/update/urn:li:activity:7464066009096761344/'],
    ],
    period: 'Nov 2025 – Present',
    detail:
      'Founded UWGB’s first Google Developer Groups chapter, leading hands-on workshops and technical programs in artificial intelligence, software development, and cloud technologies. Represented UW–Green Bay at Google I/O in Mountain View and the North America GDG Summit.',
  },
  {
    role: 'President',
    id: 'nsa',
    organization: 'Nepalese Students’ Association',
    photo: {
      file: 'dashain',
      caption: 'Dashain celebration · October 2026',
      alt: 'Nepalese Students’ Association members celebrating Dashain at the Mauthe Center',
    },
    links: [['NSA on Instagram', 'https://www.instagram.com/nsauwgb/']],
    period: '2026 – Present',
    detail:
      'Coordinated cultural programs and community outreach, including a Dashain celebration attended by more than 120 people at the Mauthe Center. Additional initiatives included Tihar, Deusi Bhailo, Momo Night, Teej, and flood relief fundraising.',
  },
  {
    id: 'anvaya',
    role: 'Project Co-Mentor',
    organization: 'Uunchai · Anvaya',
    period: 'Summer 2026',
    detail:
      'Mentored six high school students through a 6-week Scrum-based development program, using Jira to manage sprints, track tasks, and guide development of a Progressive Web Application connecting Nepalese farmers directly with retailers. Co-mentored the Anvaya project with Sumit Karki.',
    links: [visitAnvaya, ['About Uunchai', 'https://uunchai.org/']],
  },
  {
    role: 'Vice President',
    organization: 'Coding Club · The College of Idaho',
    period: 'Dec 2023 – May 2024',
    detail:
      'Organized programming sessions, a coding treasure hunt, and workshops on web development and résumé preparation.',
  },
  {
    role: 'Founder & Vice President',
    organization: 'Nepalese Students’ Association · The College of Idaho',
    period: 'Oct 2023 – May 2024',
    detail:
      'Co-founded the association, designed promotional materials, and coordinated campus celebrations for Dashain, Tihar, and Nowruz.',
  },
]

export const awards = [
  ['2026', 'WiSys Innovation On-Ramp', '2nd place · Togress'],
  ['2026–27', 'Carl E. Krog Memorial Scholarship', 'Awarded for academic excellence and outstanding coursework.'],
  ['2026–27', 'Foundations Health & Wholeness Scholarship', 'Selected in recognition of academic accomplishments.'],
  ['2026', 'Sherry Anklam Memorial Award', 'Received NEW AITP grant for academic excellence and leadership.', {
    file: 'aitp',
    alt: 'Sachin holding a $1,000 award check from NEW AITP',
  }],
  ['2025–26', 'Rising New Organization of the Year', 'GDG on Campus · UW–Green Bay', {
    file: 'gdg-award',
    alt: 'UW–Green Bay’s 2025–26 certificate for our Google Developer Group',
  }],
  ['2025', 'HackPrinceton · XChange', '2nd place · Most Impactful Use of the X API'],
  ['2024', 'Campus Service Award', 'The College of Idaho · IT support'],
  ['2022', 'I-FIT Challenge', 'Iowa State University · $500 grant'],
  ['2021', 'National Young Scientists’ Summit', '1st runner-up · Environmental Science'],
  ['Academic', 'Dean’s List · High Honors', 'UW–Green Bay and The College of Idaho'],
  ['School', 'Dr. Prakash Dev Award & Laxmi Award', 'Academic excellence · Secondary education'],
]
