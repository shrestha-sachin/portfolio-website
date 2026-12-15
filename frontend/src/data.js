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
    'We built Togress so student clubs can see who’s doing what, set deadlines and pass unfinished work to new officers.',
  recognition: 'Our team won 2nd place at WiSys Innovation On-Ramp.',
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
    summary: 'I spent the summer on FTI’s Data & Analytics team.',
    details: [
      'Built Bronze-to-Silver transformations and added checks in BigQuery to catch duplicate keys, missing rows and records with no matching parent.',
      'Used K-means to group similar builds so the team could estimate costs and labor from past work.',
      'Moved SafetyBot out of a Jupyter notebook and into a React and Flask app with Plotly charts built on BigQuery data.',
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
    summary: 'I worked with the help desk and the teams that track ingredients at each plant.',
    details: [
      'Updated the vendor portal so suppliers could check ingredient levels in real time, improving supply chain visibility by 25%.',
      'Wrote Python scripts that turned support emails into tickets and drafted replies, cutting manual work by 40%.',
      'Fixed software and equipment issues at several plants.',
    ],
    tags: ['Python', 'React', 'Flask', 'Plotly', 'Automation'],
  },
  {
    id: 'idaho-it',
    role: 'IT Assistant',
    company: 'The College of Idaho',
    location: 'Caldwell, ID',
    period: 'Jan – May 2024',
    summary: 'I helped students and faculty with their campus accounts.',
    details: [
      'Worked with the security team on device protection and spam filters for over 500 people.',
      'Set up two-factor authentication and helped people get back into their accounts.',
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
    'We studied how to estimate hemoglobin levels from a fingertip pulse recorded on a phone. I worked on generating synthetic data for groups with fewer samples. Each site kept its original patient records.',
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
    summary: 'Checking phone and dashcam video for false pothole reports.',
    description:
      'A shadow or a manhole cover can fool a pothole detector. For my capstone, I’m testing how often that happens on roads in Green Bay and comparing the results with public road datasets.',
    tags: ['YOLO', 'BoT-SORT', 'MobileNetV3', 'Python'],
    repo: gh + 'pothole-verification',
    more: ['View poster (PDF)', poster.pdf],
  },
  {
    title: 'XChange',
    category: 'Full stack · HackPrinceton',
    image: stories + 'hackprinceton.jpg',
    alt: 'Teammates high-fiving over laptops at HackPrinceton',
    summary: 'A stock trading simulator with live sentiment from X.',
    description:
      'We built XChange in 36 hours at HackPrinceton. I worked on simulated trades and portfolio tracking. The app uses Grok to summarize market sentiment on X. We finished in the top 12 of 194 projects and received the Most Impactful Use of the X API award.',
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
    summary: 'A prototype for finding doctors and booking visits in Nepal.',
    description:
      'I built the sign-in, profile and appointment screens in Flutter. The Android and web versions share the same components.',
    tags: ['Flutter', 'Dart', 'Firebase', 'Material Design'],
    repo: 'https://github.com/Connect-Well-Nepal/connect-well-nepal',
  },
  {
    title: 'Anvaya',
    category: 'Web app · Project co-mentor',
    image: stories + 'anvaya.png',
    style: 'anvaya',
    alt: 'Anvaya logo',
    summary: 'A marketplace where farmers in Nepal can sell directly to retailers and arrange transport.',
    description:
      'I co-mentored six students building Anvaya, a marketplace for farmers and retailers in Nepal. I helped them design the backend, sync offline changes and integrate eSewa payments.',
    tags: ['Node.js', 'PostgreSQL', 'IndexedDB', 'eSewa'],
    more: visitAnvaya,
  },
  {
    title: 'FedHemo',
    more: ['Read the paper', fedHemo.url],
    category: 'Machine learning',
    style: 'pulse',
    summary: 'Estimating hemoglobin levels from a pulse recorded on a phone.',
    description:
      'I used CTAB-GAN+ to generate synthetic training data while each site kept its patient records private. I compared XGBoost and CatBoost, then used SHAP to see which features mattered most to each model.',
    tags: ['Python', 'CTAB-GAN+', 'XGBoost', 'CatBoost', 'SHAP'],
  },
  {
    title: 'PLC monitoring',
    category: 'Industrial software',
    style: 'tanks',
    summary: 'A live view of flour and oil levels across production lines.',
    description:
      'Operators can check several tanks at once and compare today’s readings with past levels. I built the dashboard in Flask and used separate threads to read from ControlLogix and SLC500 controllers.',
    tags: ['Python', 'Flask', 'JavaScript', 'pylogix', 'pycomm3'],
    repo: gh + 'plc',
  },
  {
    title: 'SecAPI',
    category: 'Developer tools',
    style: 'terminal',
    summary: 'An encrypted vault for API keys that runs in your terminal.',
    description:
      'I wrote SecAPI in Python to keep API keys out of source code. It encrypts keys locally with AES and lets you manage them using plain English commands.',
    tags: ['Python', 'AES', 'Azure OpenAI'],
    repo: gh + 'SecAPI',
    more: ['Video demo', 'https://www.youtube.com/watch?v=2Up_qoX97FA'],
  },
  {
    title: 'Tiny Autograd',
    category: 'Deep learning',
    style: 'autograd',
    summary: 'A small Python library for backpropagation.',
    description:
      'I wrote my own automatic differentiation engine to understand how backpropagation works. It tracks each calculation in a graph, then walks backward through the graph to compute gradients.',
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
    summary: 'My Python app detects the language, translates the text and saves past translations.',
    repo: gh + 'Language-Translator',
  },
  {
    title: 'Climate change',
    category: 'Short film · 2023',
    id: '59qX-nbr_sg',
    summary: 'How a changing climate affects Nepal’s landscape and its people.',
  },
  {
    title: 'I-FIT Challenge',
    category: 'Pitch · 2022',
    id: 'Ho4NSggbu6E',
    summary:
      'We pitched a bank for children in Nepal at Iowa State University’s I-FIT Challenge.',
  },
]

export const coverage = [
  [
    'The Business News',
    'My interview about organizing HackGB',
    'https://thebusinessnews.com/northeast/first-annual-hackgb-hackathon-held-at-uwgb-it-was-a-success/',
  ],
  [
    'Startup Wisconsin',
    'What the winning teams built at HackGB',
    'https://www.startupwi.org/blog/hackgb-2026-recap',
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
      'I started our chapter and run workshops on software, AI and cloud computing. I also represented UW–Green Bay at Google I/O and the North America GDG Summit.',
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
      'More than 120 people joined us for Dashain. We also hosted Tihar, Deusi Bhailo, Momo Night and Teej, and raised money for flood relief.',
  },
  {
    id: 'anvaya',
    role: 'Project Co-Mentor',
    organization: 'Uunchai · Anvaya',
    period: 'Summer 2026',
    detail:
      'For six weeks, I co-mentored six high school students in Nepal as they built Anvaya. I helped the team plan weekly sprints and design a marketplace that farmers could use even when they lost their internet connection.',
    links: [visitAnvaya, ['About Uunchai', 'https://uunchai.org/']],
  },
  {
    role: 'Vice President',
    organization: 'Coding Club · The College of Idaho',
    period: 'Dec 2023 – May 2024',
    detail:
      'We ran coding nights and a coding treasure hunt. I also organized workshops on web development and résumés.',
  },
  {
    role: 'Founder & Vice President',
    organization: 'Nepalese Students’ Association · The College of Idaho',
    period: 'Oct 2023 – May 2024',
    detail:
      'I helped start the club, designed our posters and organized celebrations for Dashain, Tihar and Nowruz.',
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
  ['2025', 'HackPrinceton · XChange', 'Most Impactful Use of the X API'],
  ['2024', 'Campus Service Award', 'The College of Idaho · IT support'],
  ['2022', 'I-FIT Challenge', 'Iowa State University · $500 grant'],
  ['2021', 'National Young Scientists’ Summit', '1st runner-up · Environmental Science'],
  ['Academic', 'Dean’s List · High Honors', 'UW–Green Bay and The College of Idaho'],
  ['School', 'Dr. Prakash Dev Award & Laxmi Award', 'Academic excellence · Secondary education'],
]
