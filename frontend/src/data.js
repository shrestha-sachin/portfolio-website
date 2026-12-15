const stories = './Resources/Images/Stories/'

export const personalInfo = {
  name: 'Sachin Shrestha',
  address: 'Green Bay, WI, USA',
  email: 'sachinshrestha2635@gmail.com',
  phone: '986-268-5223',
  linkedin: 'linkedin.com/in/sachin-stha/',
  github: 'github.com/shrestha-sachin',
  facebook: 'facebook.com/sachin.stha.26',
  instagram: 'instagram.com/sachin_shrestha__',
  youtube: '@sachin-stha',
}

export const education = [
  {
    institution: 'University of Wisconsin–Green Bay',
    degree: 'B.S. Computer Science · Artificial Intelligence',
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
  Languages: ['Python', 'SQL', 'JavaScript', 'Java', 'Dart', 'R', 'HTML & CSS'],
  'AI & data': [
    'PyTorch',
    'YOLO',
    'Pandas',
    'scikit-learn',
    'XGBoost',
    'CatBoost',
    'K-means',
    'CTAB-GAN+',
    'SHAP',
    'Grok API',
    'BigQuery',
    'PostgreSQL',
    'Vertex AI',
    'Azure OpenAI',
  ],
  Applications: ['React', 'Flask', 'Node.js', 'Flutter', 'Angular', 'Streamlit', 'Tailwind CSS'],
  'Cloud & tools': ['Google Cloud', 'Docker', 'Git', 'Firebase', 'Boomi', 'Figma', 'Jira'],
}

export const togress = {
  id: 'togress',
  role: 'Co-founder',
  company: 'Togress',
  location: 'Green Bay, WI',
  period: 'Present',
  summary:
    'I co-founded Togress with Sumit, who leads the project. We built it for the moment a new club officer takes over and needs to know what’s still in progress, who’s working on it and what’s due next.',
  recognition: 'Sumit and I took 2nd place at WiSys Innovation On-Ramp.',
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
    summary: 'One of my projects with FTI’s Data & Analytics team was to see how past builds could help us estimate the cost of a new one.',
    details: [
      'I used K-means to group similar builds so estimators could compare a new job with past work and plan for labor and capacity.',
      'Before the data reached analysts, I checked for duplicate keys, missing rows and records without a matching parent as part of the BigQuery Bronze-to-Silver pipeline.',
      'I also turned SafetyBot, a Jupyter notebook, into a web app. A Flask API connects BigQuery to interactive Plotly charts in React.',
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
    summary: 'I split my time between on-site IT support and building software for the help desk and ingredient suppliers.',
    details: [
      'I rebuilt the vendor portal so suppliers could see ingredient levels as they changed, improving supply chain visibility by 25%.',
      'Python scripts and an AI assistant turned incoming emails into support tickets and drafted replies, cutting manual work by 40%.',
      'At several plants, I worked directly with employees to troubleshoot equipment and software.',
    ],
    tags: ['Python', 'React', 'Flask', 'Plotly', 'Automation'],
  },
  {
    id: 'idaho-it',
    role: 'IT Assistant',
    company: 'The College of Idaho',
    location: 'Caldwell, ID',
    period: 'Jan – May 2024',
    summary: 'At the campus IT desk, I often worked one-on-one with students and faculty who were locked out of their accounts.',
    details: [
      'I walked people through account recovery and helped them set up two-factor authentication.',
      'Behind the scenes, I worked with the security team on device protection and spam filtering for more than 500 people.',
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
    'In FedHemo, we studied how to estimate hemoglobin levels from a fingertip pulse recorded on a phone. I generated synthetic data for groups with fewer samples so each site could keep its original patient records private.',
}

export const publications = [fedHemo]

export const poster = {
  title: 'Enhancing Pothole Detection Accuracy Using Road Video Analysis',
  authors: ['Sachin Shrestha', 'Iftekhar Anam', 'Nafi Us Sabbir Sabith'],
  pdf: './Resources/Research/Pothole-Detection-Poster.pdf',
  preview: preview('pothole-poster'),
}

export const forecastingReport = './Resources/Research/Smart_Home_Forecasting_Progress_Report.pdf'

const visitAnvaya = ['Visit Anvaya', 'https://anvayanepal.com/']

export const software = [
  {
    title: 'Pothole verification',
    category: 'Computer vision',
    image: stories + 'road-study.jpg',
    style: 'road',
    alt: 'Four road frames with pothole detections from my research poster',
    summary: 'How often do shadows and road repairs pass for potholes on camera?',
    description:
      'For my capstone, I’m testing a pothole detector on phone and dashcam footage from Green Bay. I compare those results with public road datasets to see where the detector gets confused by shadows, patches and manhole covers.',
    tags: ['YOLO', 'BoT-SORT', 'MobileNetV3', 'Python'],
    repo: gh + 'pothole-verification',
    more: ['View poster (PDF)', poster.pdf],
  },
  {
    title: 'XChange',
    category: 'Full stack · HackPrinceton',
    image: stories + 'hackprinceton.jpg',
    alt: 'Teammates high-fiving over laptops at HackPrinceton',
    summary: 'Practice trading stocks while following the conversation on X.',
    description:
      'Sujal Shah, Binayak Jha and I built XChange in 36 hours at HackPrinceton. Grok summarizes what people are saying about a stock. I worked on the simulated trades and portfolio tracking so you can see how a decision plays out. We finished in the top 12 of 194 projects and took second place for Most Impactful Use of the X API.',
    tags: ['React', 'WebSockets', 'Grok', 'X API'],
    repo: gh + 'Xchange',
    more: [
      'Devpost',
      'https://devpost.com/software/xchange-where-market-chatter-becomes-market-insight',
    ],
  },
  {
    title: 'Connect Well Nepal',
    category: 'Mobile · Web',
    image: stories + 'connect-well.png',
    style: 'nepal',
    alt: 'Connect Well Nepal logo',
    summary: 'A prototype for finding a doctor in Nepal and booking an appointment.',
    description:
      'I built the screens that take a patient from signing in and setting up a profile to booking a visit. Using Flutter let me share those screens across Android and the web.',
    tags: ['Flutter', 'Dart', 'Firebase', 'Material Design'],
    repo: 'https://github.com/Connect-Well-Nepal/connect-well-nepal',
  },
  {
    title: 'Anvaya',
    category: 'Web app · Project co-mentor',
    image: stories + 'anvaya.png',
    style: 'anvaya',
    alt: 'Anvaya logo',
    summary: 'Farmers in Nepal can sell directly to retailers and arrange delivery.',
    description:
      'A farmer might lose internet access halfway through updating a listing. As a mentor, I helped the students design a way to save changes locally and sync them when the connection returned. We also worked on the backend and eSewa payments.',
    tags: ['Node.js', 'PostgreSQL', 'IndexedDB', 'eSewa'],
    more: visitAnvaya,
  },
  {
    title: 'FedHemo',
    more: ['Read the paper', fedHemo.url],
    category: 'Machine learning',
    style: 'pulse',
    summary: 'Can a phone estimate hemoglobin levels from a fingertip pulse?',
    description:
      'Some groups had fewer samples in the training data. I used CTAB-GAN+ to generate additional examples, then compared XGBoost and CatBoost. SHAP helped me see which features each model relied on and how that varied across groups.',
    tags: ['Python', 'CTAB-GAN+', 'XGBoost', 'CatBoost', 'SHAP'],
  },
  {
    title: 'PLC monitoring',
    category: 'Industrial software',
    style: 'tanks',
    summary: 'Flour and oil levels across production lines, all on one screen.',
    description:
      'An operator can check several tanks at once and compare a reading with the same tank’s history. I built the dashboard in Flask and used separate threads for ControlLogix and SLC500 controllers so readings could update in parallel.',
    tags: ['Python', 'Flask', 'JavaScript', 'pylogix', 'pycomm3'],
    repo: gh + 'plc',
  },
  {
    title: 'SecAPI',
    category: 'Developer tools',
    style: 'terminal',
    summary: 'A local vault for managing API keys from the command line.',
    description:
      'I built SecAPI to keep credentials out of my source code. The Python tool encrypts keys locally with AES, and an Azure OpenAI integration lets me manage the vault in plain English.',
    tags: ['Python', 'AES', 'Azure OpenAI'],
    repo: gh + 'SecAPI',
    more: ['Video demo', 'https://www.youtube.com/watch?v=2Up_qoX97FA'],
  },
  {
    title: 'Tiny Autograd',
    category: 'Deep learning',
    style: 'autograd',
    summary: 'A small Python library that shows how gradients flow through a calculation.',
    description:
      'I wanted to understand what happens when you call backward() on a loss. I wrote an engine that records each operation in a graph, then retraces those steps to calculate the gradients.',
    tags: ['Python', 'Backpropagation', 'Calculus'],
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
    summary: 'A walkthrough of the Python app I built to detect a language, translate text and look up previous translations.',
    repo: gh + 'Language-Translator',
  },
  {
    title: 'Climate change',
    category: 'Short film · 2023',
    id: '59qX-nbr_sg',
    summary: 'A short film about the effects of climate change on Nepal’s landscapes and the people who live there.',
  },
  {
    title: 'I-FIT Challenge',
    category: 'Pitch · 2022',
    id: 'Ho4NSggbu6E',
    summary:
      'Our pitch at Iowa State University’s I-FIT Challenge was a bank designed for children in Nepal.',
  },
]

export const coverage = [
  [
    'The Business News',
    'How we brought HackGB to Green Bay',
    'https://thebusinessnews.com/northeast/first-annual-hackgb-hackathon-held-at-uwgb-it-was-a-success/',
    'Read interview',
  ],
  [
    'Startup Wisconsin',
    'What the HackGB winners built in 24 hours',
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
      'I started the chapter at UW–Green Bay so students could try out new tools together. We run hands-on workshops in software development, AI and cloud computing. I also represented our campus at Google I/O in Mountain View and at the North America GDG Summit.',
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
      'In October, more than 120 people gathered at the Mauthe Center for our Dashain celebration. We also came together for Momo Night, Teej, Tihar and Deusi Bhailo, and raised funds for flood relief.',
  },
  {
    id: 'anvaya',
    role: 'Project Co-Mentor',
    organization: 'Uunchai · Anvaya',
    period: 'Summer 2026',
    detail:
      'Sumit Karki and I spent six weeks mentoring six high school students in Nepal through Uunchai. Each week, we helped them decide what to build next for Anvaya, their marketplace for farmers and retailers.',
    links: [visitAnvaya, ['About Uunchai', 'https://uunchai.org/']],
  },
  {
    role: 'Vice President',
    organization: 'Coding Club · The College of Idaho',
    period: 'Dec 2023 – May 2024',
    detail:
      'Alongside our regular coding nights, we put together a treasure hunt with programming challenges. I also organized workshops on building websites and writing résumés.',
  },
  {
    role: 'Founder & Vice President',
    organization: 'Nepalese Students’ Association · The College of Idaho',
    period: 'Oct 2023 – May 2024',
    detail:
      'I helped start the association in Idaho. My part ranged from designing the posters to organizing our Dashain, Tihar and Nowruz celebrations.',
  },
]

export const awards = [
  ['2026', 'WiSys Innovation On-Ramp', '2nd place · Togress'],
  ['2026–27', 'Carl E. Krog Memorial Scholarship', 'Academic achievement'],
  ['2026–27', 'Foundations Health & Wholeness Scholarship', 'Academic achievement'],
  ['2026', 'Sherry Anklam Memorial Award', 'NEW AITP · $1,000 grant', {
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
